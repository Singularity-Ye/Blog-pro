# 🌲 Oblogsidian — 松果阁的线上星体与思维图谱
### (基于React Three Fiber & D3.js 的三维奇幻个人博客系统)

<p align="center">
  <a href="https://github.com/Singularity-Ye/personal-blog">
    <img src="https://img.shields.io/badge/Web3D-React%20Three%20Fiber-blueviolet.svg?style=flat-edge" alt="R3F">
  </a>
  <img src="https://img.shields.io/badge/Data%20Viz-D3.js-orange.svg?style=flat-edge" alt="D3">
  <img src="https://img.shields.io/badge/Pipeline-Node.js%20%7C%20AST-blue.svg?style=flat-edge" alt="AST">
  <img src="https://img.shields.io/badge/Cloud%20Hosting-Cloudflare-f38020.svg?style=flat-edge" alt="Cloudflare">
</p>

`Oblogsidian` 并不是一个冷冰冰、干巴巴的静态学术网页，而是**松果阁（屋主的 Obsidian 本地知识库）在互联网上的三维魔幻投影**。

我们将本地笔记的沙砾凝聚为璀璨的星砂，在浏览器中构建起一颗缓缓流转的三维微型星体。拨动星球，你将开启通往异世界时空大门，探寻屋主的修行手札、思维图谱与生活杂货。

---

## 🔮 奇幻功能与设计手札 (Lore & Interfaces)

### 🪐 1. 松果星寰仪 (Pinecone Orrery)
> **“以太交织而成的幻象之茧，拨动星体以旋转命运。”**
*   **交互设计**：首页是一颗渲染在 WebGL 空间中的巨大蔚蓝色星球。星球表面的各类悬浮大陆（如 *潮汐湾*、*玄枢造物坊*、*听雨寄笺坞*）对应着不同的博客分区。你可以用鼠标随意拨动星球、旋转视距，点击漂浮大陆完成空间传送。

### 🏡 2. 密室探秘：松果屋总览 (Pinecone Room)
> **“夜色落在树冠之间，灯火从木门与林桥深处慢慢亮起。”**
*   **交互设计**：进入博客内页，呈现的是一个充满森林治愈气息的“炼金术士树屋”。古朴的羊皮卷轴、温暖的油灯以及神秘的药剂架构成了背景。
*   **游园星图**：屏幕右上角内嵌了一个复古黄铜质感的“导航星盘”，点击星轨上的节点（如 *屋下*、*林间*、*回廊*、*旧柜*），即可在树屋的不同角落间流畅穿梭。

### 🗺️ 3. 星砂浑天图谱 (Stellar Sands Astrolabe)
> **“星砂汇聚，凝为棋局。此阵沟通大千，每一步皆是因果。”**
*   **交互设计**：我们将 Obsidian 本地的笔记关联网络具象化为“浑天星砂图谱”。图谱大厅左侧为笔记索引，右侧为图谱微缩预览。点击任意一篇笔记，右侧的星轨图谱会以该笔记为引力中心进行动态演进，展现知识的涟漪。

### 🐸 4. 听雨寄笺坞 (Rain Listening Wharf)
> **“在青蛙旅人悠闲垂下的钓线末端，正悬挂着一枚水纹激荡的魔法名片。”**
*   **趣味彩蛋**：这是屋主的个人名片页。在一片唯美静谧的池塘夜色中，松果阁的吃货向导兼资深钓客——**“蛤蟆祥”（祥哥）**，正舒适地躺在碧绿的荷叶椅上钓鱼。
*   **交互卡片**：祥哥的钓线吊着一张散发着微光的“水润透明名片”，卡片上镌刻着屋主的魔法邮箱与 GitHub 传送门，支持鼠标悬停翻转（Flip）与拉拽抖动（Spring Reset），极具弹性交互趣味。

### 🧭 5. 浮生道途屿 (Journey Island - RPG Character Card)
> **“气血不足，胜在道心随缘。借凡俗笔墨，勾勒大道痕迹。”**
*   **游戏化简历**：这是博客中极具特色的**游戏化关于我/个人编年史页面**。
    *   **角色卡属性**：左侧为屋主的魔法面板，进度条形式动态展示“气血”、“悟性”、“丹道”、“身法”等属性，更尊称 Gemini 为“恩师”，称 DeepSeek 为“坐骑”。
    *   **主修法术书**：技能列表被设计成魔法格，分为笔耕系、问道系等技能，消耗不同真气，代表屋主的不同开发技能储备。
    *   **冒险者日志**：右下方则是屋主自 2024.6 开始接触 AI Coding 并不断拓荒的学习编年史。
    *   **环形法阵菜单**：右下角提供了一套带发光展开动画的环形轨迹悬浮导航菜单，支持页面维度的快速转换。

---

## 🖼️ 视觉效果展示 (Visual Gallery)

### 🪐 3D 松果星寰仪
![松果星寰仪](./images/home_3d_globe.jpg)

### 🏡 松果屋总览 & 游园星图
![松果屋总览](./images/cozy_study_room.jpg)

### 🗺️ 星砂浑天图谱大厅
![星砂浑天图谱](./images/graph_lobby.jpg)

### 🕸️ 浑天图谱全局模态框 (编译原理双链网络)
![浑天图谱全局模态框](./images/d3_relation_graph.jpg)

### 🐸 听雨寄笺坞 & 蛤蟆祥钓鱼卡片
![听雨寄笺坞](./images/profile_frog_card.jpg)

### 🧭 浮生道途屿 & 游戏化个人面板
![浮生道途屿](./images/about_me_rpg.png)

### 🌀 环形轨迹悬浮菜单展开效果
![环形菜单展开](./images/about_me_rpg_menu.png)

---

## 🛠️ 幕后的炼金术 (Behind-the-Scenes Magic)

为了维系这颗星体的运转，我们在幕后绘制了复杂的“技术魔法阵”：
1.  **AST 语法树重构 (以太编译)**：使用 Node.js 构建自动化编译管道。基于 `Remark` 与 `Rehype` 将本地 Markdown 笔记解析为抽象语法树，自动修复 Wiki 双链链接，过滤并压缩所引用的图片。
2.  **GPU 显存安全网 (法阵清理)**：在 React 卸载生命周期中，深度遍历 R3F 星球渲染树，对几何体与材质显式调用 `dispose()` 进行垃圾清理，防止频繁切换页面导致浏览器 WebGL 上下文崩溃丢失。
3.  **D3.js 力学平滑 (引力调优)**：微调多体引力仿真的 Velocity Decay（速度衰减），并在图谱容器上启用 GPU 硬件加速，防止节点过多时产生“毛球状”卡顿与视觉崩溃。

---

## 💻 开启传送法阵 (Quick Start)

### 1. 注入以太能量 (.env 配置)
在 `personal-blog` 根目录下，将 `.env.example` 复制并重命名为 `.env`，配置你本地 of Obsidian 仓库绝对路径：
```env
OBSIDIAN_VAULT_PATH="C:/Users/YourName/Documents/Obsidian Vault"
```

### 2. 激活法阵 (安装与启动)
```bash
# 激活依赖
npm install

# 召唤同步脚本 (自动扫描并编译本地笔记)
npm run sync-notes

# 开启传送门 (启动本地开发服务器)
npm start
```
在浏览器中访问 `http://localhost:3000/`，欢迎来到松果阁的异次元投影！