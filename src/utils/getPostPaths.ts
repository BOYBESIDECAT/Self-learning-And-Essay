import { getRelativeLocaleUrl } from "astro:i18n";
import config from "@/config";

/**
 * 文章集合的 ID 已经是最终路径：
 * - frontmatter 填写了 slug 时为该 slug；
 * - 未填写时为文稿所在文件夹路径。
 * 因此这里只做首尾斜杠清理，不再拼接文件名或文件名 slug。
 */
function normalizePostId(id: string): string {
  return id.replace(/^\/+|\/+$/g, "");
}

/**
 * Returns the slug-only path for use as a route param in `getStaticPaths`.
 * No base prefix, no locale — Astro handles those at a higher level.
 * e.g. `/why-not-algorithm-contest`
 */
export function getPostSlug(id: string): string {
  return `/${normalizePostId(id)}`;
}

/**
 * Returns a fully navigable URL for use in `<a href>` and RSS links.
 * Applies both locale routing and the configured Astro base via
 * `getRelativeLocaleUrl`.
 * e.g. `/Self-learning-And-Essay/posts/why-not-algorithm-contest/`
 */
export function getPostUrl(
  id: string,
  locale: string | undefined = config.site.lang
): string {
  return getRelativeLocaleUrl(locale, `posts/${normalizePostId(id)}`);
}
