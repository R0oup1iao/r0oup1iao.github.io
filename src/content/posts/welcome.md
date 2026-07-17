---
title: 欢迎来到我的博客
date: 2026-07-13
description: 这是用 Astro 搭建的静态博客 1.0 框架，用来记录遥感 AI 与论文解读。
tags: [随笔, 公告]
---

## 关于这个博客

这是一个用 [Astro](https://astro.build) 搭建的极简静态博客。

- 纯静态，部署到 GitHub Pages，零成本
- 写文章只需在 `src/content/posts/` 里新增一个 `.md` 文件
- 支持明暗主题、标签、响应式布局

没有花哨的小组件，没有莫名其妙的小游戏——只有干净的内容。

## 如何写一篇新文章

1. 在 `src/content/posts/` 新建一个 `.md` 文件
2. 顶部加上 frontmatter（`title` / `date` / `description` / `tags`）
3. 下面写正文（标准 Markdown）

本地预览：

```bash
npm install
npm run dev
```

然后打开 http://localhost:4321 即可。

## 下一步

- 改掉 `Header.astro` 里的站点名和 `astro.config.mjs` 里的 `site`
- 把 `src/content/posts/` 下的示例文章换成你自己的
- 推到 GitHub，开启 Pages 自动部署
