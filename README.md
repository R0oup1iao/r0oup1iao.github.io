# 我的博客（Astro 静态博客 1.0）

一个极简、干净的个人博客骨架：纯静态、部署到 GitHub Pages、零成本。
支持明暗主题、标签、响应式，写文章只需新增 Markdown 文件。

## 目录结构

```
.
├── astro.config.mjs        # 站点配置（site / base）
├── src/
│   ├── content.config.ts   # 文章集合与字段定义
│   ├── content/posts/      # 你的文章（.md 文件）
│   ├── layouts/            # 页面骨架
│   ├── components/         # 头部 / 底部等组件
│   ├── pages/              # 路由（首页 / 关于 / 文章页）
│   └── styles/global.css   # 全局样式（主题变量在这）
├── public/                 # 静态资源（favicon 等）
└── .github/workflows/      # GitHub Pages 自动部署
```

## 本地开发

```bash
npm install      # 首次安装依赖
npm run dev      # 本地预览 http://localhost:4321
npm run build    # 构建到 dist/
```

## 写一篇新文章

在 `src/content/posts/` 下新建 `YYYY-MM-DD-标题.md`，顶部写 frontmatter：

```markdown
---
title: 文章标题
date: 2026-07-13
description: 一句话简介（显示在首页）
tags: [论文解读, 高光谱]
---

正文用标准 Markdown 写。
```

## 部署到 GitHub Pages

1. 把仓库推到 GitHub（仓库名建议用 `<用户名>.github.io`，可直接作为用户页）。
2. 仓库 **Settings → Pages → Build and deployment → Source 选 "GitHub Actions"**。
3. 推送到 `main` 分支，Actions 会自动构建并发布。
4. 在 `astro.config.mjs` 里把 `site` 改成你的地址。

## 自定义域名（可选）

1. 在域名注册商处添加一条 CNAME 记录，指向 `<用户名>.github.io`。
2. 仓库 **Settings → Pages → Custom domain** 填入你的域名，GitHub 会自动签发 HTTPS 证书。
3. 把 `astro.config.mjs` 的 `site` 改成你的域名。

## 个性化

- 站点名：改 `src/components/Header.astro` 里的「我的博客」
- 配色：改 `src/styles/global.css` 顶部 `:root` 与 `[data-theme="dark"]` 的变量
- 导航：改 `Header.astro` 里的 `nav` 数组
- 关于页：编辑 `src/pages/about.astro`
