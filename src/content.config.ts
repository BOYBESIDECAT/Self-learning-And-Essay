import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";

/** 文稿目录位于仓库根目录，每篇文稿一个文件夹，图片与文稿放在同一目录。 */
export const BLOG_PATH = "essay";

const posts = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.{md,mdx}",
    base: `./${BLOG_PATH}`,
    /**
     * 文稿 ID 优先使用 frontmatter 中的 slug；未填写时退回文件夹路径。
     * 这样路由和文章链接只需要 ID，不会重复拼接文件名。
     */
    generateId: ({ entry, data }) => {
      const slug = typeof data.slug === "string" ? data.slug.trim() : "";
      if (slug) return slug.replace(/^\/+|\/+$/g, "");

      const normalized = entry.replace(/\\/g, "/");
      const folders = normalized
        .split("/")
        .filter(Boolean)
        .slice(0, -1);
      return (
        folders.join("/") || normalized.replace(/\.[^/.]+$/, "")
      ).replace(/^\/+|\/+$/g, "");
    },
  }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(config.site.author),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      description: z.string(),
      /** 文章 URL 使用的英文 slug；作为 loader generateId 的首选来源。 */
      slug: z.string().optional(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      /**
       * 封面图。可用 frontmatter 显式指定（相对文稿的路径，如 ./custom.png），
       * 也可以不填写，由同目录的 cover.* / 封面.* 自动识别，见 src/utils/getPostCover.ts。
       */
      cover: image().optional(),
      /** 封面图的 alt 文本；未填写时回退到文章 title。 */
      coverAlt: z.string().optional(),
      ogImage: image().or(z.string()).optional(),
      canonicalURL: z.string().optional(),
      hideEditPost: z.boolean().optional(),
      hideToc: z.boolean().optional(),
      // An empty value means "not set", so the site timezone applies.
      timezone: z
        .string()
        .optional()
        .transform(tz => tz || undefined),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

export const collections = { posts, pages };
