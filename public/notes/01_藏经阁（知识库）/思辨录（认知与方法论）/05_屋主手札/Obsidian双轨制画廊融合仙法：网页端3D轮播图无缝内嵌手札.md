---
title: "Obsidian双轨制画廊融合仙法：网页端3D轮播图无缝内嵌手札"
type: "tech"
category: "Obsidian"
tags: [Obsidian, WebGL, iframe, CSS, 知识库排版]
---

# Obsidian双轨制画廊融合仙法：网页端3D轮播图无缝内嵌手札

## 0. 原始资料
- 来源：松果阁 pair programming 研讨与交互演进成果
- 本地证据：[[松果阁 AI 终端与知识管理架构总览]]

## 1. 它解决什么问题
在 Obsidian 笔记系统中，用户常常需要展示精美的图片集（如图集手札、探店图录等）。然而，Obsidian 内部渲染 3D/WebGL 交互式组件（如 Three.js / OGL）受到安全性与渲染沙盒的诸多限制，难以直接写原生脚本渲染。
如果单纯在 Markdown 里平铺静态图片，不仅排版冗长单调，还会导致 Obsidian 笔记内容臃肿。
本手札通过**「双轨制嵌入法」**，让 Obsidian 笔记以极低的性能开销、完美的视觉贴合度，直接内嵌网页端的 WebGL 3D 轮播图，且不影响网页端的独立展示。

## 2. 核心价值与效益
- **动态图集纯享版**：在 Obsidian 中直接玩转可交互、带物理惯性拖拽、滚轮缩放的 3D 圆弧画廊。
- **免除多余平铺**：利用 CSS 隐藏原始图片，解决 Obsidian 笔记中 iframe 画廊与大块静态图片并存的“内容冗余”问题。
- **两端无缝自适应**：网页端编译时会自动滤掉 iframe 换用原生 React 渲染；Obsidian 端自适应日夜深浅色主题，背景完全透明融合。

## 3. 关键技术点
1. **透明嵌入模式 (`?embed=true`)**：
   - 网页端判断 URL 中存在 `embed=true` 时，动态为 `document.body` 注入 `.is-embed` 类。
   - CSS 强制将背景 and 容器重置为 `transparent !important`。
   - 隐去全局导航、面包屑、属性面板、大纲目录等边框布局。
2. **纯画廊渲染模式 (`?galleryOnly=true`)**：
   - 网页端 React 路由检测到该参数后，执行渲染短路，**跳过正文渲染**。
   - 使用正则匹配 `## 🖼️ 图集手札` 节点，抓取图片信息并直接单独渲染 `<LifestyleGallery>` 组件。
3. **系统主题深浅自适应 (`prefers-color-scheme`)**：
   - 网页端自动获取父窗口（或系统）的主题色，无缝切换 3D 卡片文本颜色（日间暗色、夜间暖金），确保对比度。
4. **两端各取所需**：
   - 网页预处理器 `preprocessMarkdown` 在检测到该节有多张图片时，会使用 React 模块整体替换该节。因此 Obsidian 笔记里的 `<iframe>` 代码在网页端是**不可见且被自动剥离**的，绝无套娃风险。

## 4. My 现有系统如何接入
- **前端页面修改**：已在 `App.js` 中全局注入 `is-embed` 类切换器；在 `Note.jsx` 中编写了 `galleryOnly` 拦截条件以及 sidebar `Obsidian 联动` 的一键复制代码。
- **Obsidian 联动触发**：若某篇 lifestyle 笔记的 `## 🖼️ 图集手札` 区域内图片不少于 2 张，侧边栏会自动浮现「复制 3D 轮播图嵌入代码」按钮。

## 5. MVP 落地方案
在符合 Lifestyle 规范的笔记（美食、旅游）的 `## 🖼️ 图集手札` 标题下，粘贴如下结构：

```markdown
## 🖼️ 图集手札

<iframe src="http://localhost:3002/note/03_%E7%94%9F%E6%B4%BB%E7%B0%BF%EF%BC%88%E7%94%9F%E6%B4%BB%E5%8C%BA%EF%BC%89/%E9%A3%9F%E5%91%B3%E5%BD%95%EF%BC%88%E7%BE%8E%E9%A3%9F%E4%B8%8E%E6%8E%A2%E5%BA%97%EF%BC%89/%E9%92%B1%E5%A1%98%E5%8C%BA%EF%BC%88%E4%B8%8B%E6%B2%99%EF%BC%89/2026-06-01_%E4%B8%8B%E6%B2%99%E5%87%A1%E5%B0%98%E9%A3%9F%E8%82%86%E5%88%9D%E6%8E%A2?embed=true&galleryOnly=true" style="width: 100%; height: 480px; border: none; background: transparent;" scrolling="no"></iframe>

<div style="display: none;">
![美食特色|酸辣开胃的柠檬湛江鸡](https://...)
![就餐环境|古色古香的宋风卡座](https://...)
</div>
```

## 6. 风险、限制与坑
- **Iframe 高度裁剪**：3D 画廊容器设计高度为 `380px`，加上底部动态说明文字为 `60px`，因此 iframe 的 CSS height 至少需要 `480px`，否则在触发放大图模式时，部分区域可能被 iframe 边界裁剪。
- **路径 UrlEncode**：Obsidian 的文件路径如果含有中文、空格、括号等，拼入 `src` 前必须进行正确的 `encodeURIComponent` 编码。
- **本地服务强依赖**：必须在本地运行个人博客开发服务器（通常是 `localhost:3002` 或部署后的静态域），Obsidian 才能顺利加载 iframe 视图。

## 7. 可执行 Todo
- [x] 网页端支持 body 背景透明与 `galleryOnly` 模式过滤
- [x] 实现側栏一键生成并复制 Obsidian 嵌入代码
- [x] 解决 3D 卡片侧边点击跳转滚动与中心双击缩放对齐问题
- [ ] 考虑用自动化脚本一键批量将已发布美食攻略的原始图片包裹上 `<div style="display: none;">` 并置入 iframe。

## 8. 最终判断
该方案属于知识库美化与展示解耦的“终极仙术”，成功实现数据源与动态交互在 Obsidian 和 Blog 前端的双轨无缝集成。全面通过测试，已并入个人博客主干分支。
