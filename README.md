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

## 封面图

每篇文稿都可以在**文稿所在文件夹**放一张封面图。构建时会自动识别并显示为首页、文章列表（含归档和标签页）的卡片缩略图，以及文章详情页标题、日期下方的大图；没有封面的文章保持原来的纯文字卡片和文章页，不会生成占位图。

### 自动识别

把图片命名为下列文件名之一，和 `.md` 文稿放在同一个文件夹即可，**不需要修改 frontmatter**：

- `cover.jpg`、`cover.jpeg`、`cover.png`、`cover.webp`、`cover.avif`
- `封面.jpg`、`封面.jpeg`、`封面.png`、`封面.webp`、`封面.avif`

文件名和扩展名**都区分大小写，请全部使用小写**（Linux 上 `Cover.jpg`、`cover.JPG` 等不会被识别）。支持的格式为 JPG/JPEG、PNG、WebP 和 AVIF。

同一文件夹里放了多个候选文件时，按以下顺序取第一个：

1. `cover.jpg`
2. `cover.jpeg`
3. `cover.png`
4. `cover.webp`
5. `cover.avif`
6. `封面.jpg`
7. `封面.jpeg`
8. `封面.png`
9. `封面.webp`
10. `封面.avif`

建议每篇文稿只保留一张候选封面，避免混淆。

### 用 frontmatter 显式指定

也可以在 frontmatter 中填写可选的 `cover`（相对当前文稿的路径，例如 `./custom.png`），它的优先级高于同目录自动识别；可选的 `coverAlt` 用作封面图的 alt 文本，未填写或为空时使用文章 `title`：

```yaml
---
title: 计算机就业方向
cover: ./custom.png # 可选；相对当前文稿，优先于自动识别
coverAlt: 计算机就业方向封面 # 可选；不填则使用 title
---
```

封面在卡片中按 16:10、在文章详情页按 16:9 的比例裁切填充（`object-fit: cover`），建议使用主体居中的横版图片。构建时由 `astro:assets` 生成响应式 WebP 图片，路径会自动带上 `/Self-learning-And-Essay/` 子路径。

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
