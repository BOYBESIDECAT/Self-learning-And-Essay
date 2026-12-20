import type { CollectionEntry } from "astro:content";
import type { ImageMetadata } from "astro";

/**
 * 自动识别封面的候选文件名，按优先级从高到低排列。
 *
 * 只识别全小写的文件名与扩展名（Linux 上大小写敏感）；同一目录存在多个
 * 候选时，取本数组中靠前的一个。frontmatter 显式填写的 cover 永远优先。
 */
export const AUTO_COVER_FILENAMES = [
  "cover.jpg",
  "cover.jpeg",
  "cover.png",
  "cover.webp",
  "cover.avif",
  "封面.jpg",
  "封面.jpeg",
  "封面.png",
  "封面.webp",
  "封面.avif",
] as const;

export type AutoCoverFilename = (typeof AUTO_COVER_FILENAMES)[number];

/**
 * 构建时收集 essay/ 下所有自动封面候选。
 * glob 的 key 形如 "../../essay/文稿文件夹/cover.jpg"；eager 导入后默认导出
 * 是 Astro 处理过的 ImageMetadata，可直接交给 astro:assets 的 Image。
 */
const coverModules = import.meta.glob<{ default: ImageMetadata }>(
  "../../essay/**/{cover,封面}.{jpg,jpeg,png,webp,avif}",
  { eager: true }
);

/** 以站点根目录为基准的文件夹路径（如 "essay/某篇文稿"）为 key。 */
const coversByFolder = new Map<string, Map<string, ImageMetadata>>();

for (const [modulePath, module] of Object.entries(coverModules)) {
  const normalizedPath = modulePath
    .replace(/\\/g, "/")
    .replace(/^(\.\.\/)+/, "");
  const slashIndex = normalizedPath.lastIndexOf("/");
  if (slashIndex === -1) continue;

  const folder = normalizedPath.slice(0, slashIndex);
  const filename = normalizedPath.slice(slashIndex + 1);

  let folderCovers = coversByFolder.get(folder);
  if (!folderCovers) {
    folderCovers = new Map();
    coversByFolder.set(folder, folderCovers);
  }
  folderCovers.set(filename, module.default);
}

/**
 * 把 glob loader 给出的 filePath（相对站点根目录，如
 * "essay/某篇文稿/文稿.md"）转换成所在文件夹。
 */
function getPostFolder(filePath: string | undefined): string | undefined {
  if (!filePath) return undefined;

  const normalizedPath = filePath.replace(/\\/g, "/").replace(/^\.\//, "");
  const slashIndex = normalizedPath.lastIndexOf("/");
  if (slashIndex === -1) return undefined;

  return normalizedPath.slice(0, slashIndex);
}

export type PostCover = {
  image: ImageMetadata;
  alt: string;
  /** frontmatter 显式指定，还是从文稿所在文件夹自动识别。 */
  source: "frontmatter" | "auto";
};

/**
 * 解析文章的封面图。
 *
 * 1. frontmatter 的 `cover` 优先；
 * 2. 否则按 AUTO_COVER_FILENAMES 的顺序匹配文稿所在文件夹；
 * 3. 都没有时返回 undefined，页面不渲染任何占位内容。
 *
 * alt 优先使用 `coverAlt`，为空或未填写时回退到文章 `title`。
 */
export function getPostCover(
  post: Pick<CollectionEntry<"posts">, "data" | "filePath">
): PostCover | undefined {
  const alt = post.data.coverAlt?.trim() || post.data.title;

  if (post.data.cover) {
    return { image: post.data.cover, alt, source: "frontmatter" };
  }

  const folder = getPostFolder(post.filePath);
  const folderCovers = folder ? coversByFolder.get(folder) : undefined;
  if (!folderCovers) return undefined;

  for (const filename of AUTO_COVER_FILENAMES) {
    const image = folderCovers.get(filename);
    if (image) return { image, alt, source: "auto" };
  }

  return undefined;
}
