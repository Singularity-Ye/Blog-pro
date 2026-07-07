---
title: IO系统DMA与总线学习路线图
tags: [计算机组成原理, IO系统, DMA, 总线, 学习路线图]
created: 2026-06-27
status: active
english: I/O System, DMA and Bus Roadmap
source:
  - Week_09_01.pptx
  - Week_09_02.pptx
---

# I/O系统、DMA与总线学习路线图

> [!abstract] 考点大纲
> 本章主线是：CPU 如何和慢速、异构的外设交换数据。三种 I/O 控制方式体现 CPU 参与程度的递减：programmed I/O -> interrupt-driven I/O -> DMA。

---

## 1. 学习路线

```mermaid
flowchart TD
  A["IO系统总览"] --> B["IO模块"]
  B --> C["程序查询方式"]
  B --> D["中断驱动IO"]
  C --> E["三种IO方式比较"]
  D --> E
  E --> F["DMA"]
  F --> G["总线系统"]
  G --> H["总线仲裁"]
```

---

## 2. PPT 对应关系

| PPT | 核心内容 | 对应笔记 |
|---|---|---|
| Week_09_01 | I/O module, programmed I/O, interrupt-driven I/O | [[IO系统总览]]、[[IO模块]]、[[程序查询方式]]、[[中断驱动IO]] |
| Week_09_02 | DMA, three I/O methods, bus system, arbitration, PCIe | [[DMA]]、[[三种IO方式比较]]、[[总线系统]]、[[总线仲裁]] |

---

## 3. 题型入口

- [[00_Chapter9_IO系统DMA与总线_题型总览]]
- [[01_三种IO方式比较套路]]
- [[02_DMA传输过程简答套路]]
- [[03_IO性能开销计算套路]]
- [[04_总线带宽计算套路]]
- [[05_总线仲裁简答套路]]
