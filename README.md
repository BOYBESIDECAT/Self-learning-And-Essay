# 秋寒竹的文稿专栏

收录秋寒竹的已讲文稿、随笔与学习笔记的静态站点。

- 站点地址：<https://boybesidecat.github.io/Self-learning-And-Essay/>
- 个人主站：<https://boybesidecat.github.io/>
- GitHub 仓库：<https://github.com/BOYBESIDECAT/Self-learning-And-Essay>

站点基于 [Astro](https://astro.build/) 与 [Astro Paper](https://github.com/satnaing/astro-paper) v7.2.1 主题构建，主题以 MIT 许可证开源（见 [LICENSE](LICENSE)）。

## 内容结构

文稿全部放在仓库根目录的 `essay/` 下，**每篇文稿一个文件夹，文件夹内只放一个 `.md` 文稿**，文稿引用的图片与文稿放在同一目录，使用相对路径引用（例如 `![说明](./image.png)`）。

```text
essay/
├── 计算机就业方向/
│   └── 计算机就业方向.md
├── 【已讲】转生成为计算机核动力牛马-文案/
│   ├── 文案.md
│   └── 驴.png
└── ...
```

内容集合在 `src/content.config.ts` 中配置，`glob` loader 直接读取 `essay/`。文章 ID 的生成规则：

1. 优先使用 frontmatter 中的 `slug`；
2. 未填写 `slug` 时，使用文稿所在文件夹路径。

文章 URL 为 `/posts/<slug>/`，因此每篇文稿都应在 frontmatter 中填写唯一、语义清晰的英文 `slug`。

frontmatter 示例：

```yaml
---
title: 计算机就业方向
description: 一句话摘要
pubDatetime: 2026-12-20T00:00:00+08:00
tags:
  - 计算机就业
  - 职业规划
draft: false
slug: cs-job-directions-by-business
---
```

> 文章页会自动显示 frontmatter 的 `title`，正文开头不要再写重复的 `# 标题`，否则标题会重复出现。

站点的其他页面（如「关于」）位于 `src/content/pages/`；界面文案位于 `src/i18n/lang/zh-CN.ts`；站点名称、描述、作者、社交链接和功能开关位于 `astro-paper.config.ts`。

## 本地开发

需要 Node.js >= 22.23.4（推荐 Node 24）与 pnpm 11.3.0。仓库已在 `package.json` 中声明 `packageManager`，可直接用 Corepack：

```powershell
corepack enable
corepack prepare pnpm@11.3.0 --activate

pnpm install --frozen-lockfile
pnpm dev       # 本地开发服务器
pnpm build     # 类型检查 + 静态构建 + Pagefind 搜索索引
pnpm preview   # 预览 dist 构建结果
```

`pnpm build` 会依次执行 `astro check`、`astro build`、`pagefind --site dist`，并把搜索索引复制到 `public/pagefind` 供开发环境使用。搜索索引属于生成物，已在 `.gitignore` 中忽略。

## 部署

部署由 GitHub Actions 完成，工作流位于 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)：

- 推送到 `main` 分支或手动触发（Actions 页面 `workflow_dispatch`）；
- 安装 Node 24 与 pnpm 11.3.0，执行 `pnpm install --frozen-lockfile` 和 `pnpm build`；
- 使用 `actions/upload-pages-artifact` 上传 `dist/`，再通过 `actions/deploy-pages` 部署到 GitHub Pages。

仓库的 Pages 发布来源需要设置为 **GitHub Actions**。站点的 `base` 固定为 `/Self-learning-And-Essay/`，`astro-paper.config.ts` 中的 `site.url` 为包含该子路径的完整地址；如更改仓库名或部署路径，需要同时修改这两处。

动态 OG 图已关闭（中文字体在动态生成时显示为方块字），默认社交分享图使用 `public/default-og.jpg`，站点图标为 `public/favicon.svg` 与 `public/favicon.ico`。
