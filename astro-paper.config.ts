import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    // 完整部署地址（含 base 和末尾斜杠），保证 RSS、sitemap、robots 带上子路径。
    url: "https://boybesidecat.github.io/Self-learning-And-Essay/",
    title: "秋寒竹的文稿专栏",
    description: "收录秋寒竹的已讲文稿、随笔与学习笔记。",
    author: "秋寒竹",
    profile: "https://boybesidecat.github.io/",
    ogImage: "default-og.jpg",
    lang: "zh-CN",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 6,
  },
  features: {
    lightAndDarkMode: true,
    // 动态 OG 图对中文会渲染成方块字，改用 public/default-og.jpg 静态图。
    dynamicOgImage: false,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    {
      name: "github",
      url: "https://github.com/BOYBESIDECAT",
      linkTitle: "秋寒竹的 GitHub",
    },
  ],
  shareLinks: [],
});
