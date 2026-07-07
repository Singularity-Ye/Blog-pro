---
title: RISC_CISC与处理器设计思想学习路线图
tags: [计算机组成原理, RISC, CISC, 处理器设计, 学习路线图]
created: 2026-06-27
status: active
english: RISC, CISC and Processor Design Roadmap
source:
  - Week_12_02.pptx
---

# RISC、CISC与处理器设计思想学习路线图

> [!abstract] 考点大纲
> 本章主线是：CISC 试图用复杂指令缩小 semantic gap，RISC 反过来用简单、规整、高频的指令配合流水线和编译器优化提高性能。

---

## 1. 学习路线

```mermaid
flowchart TD
  A["CISC"] --> C["RISC与CISC对比"]
  B["RISC"] --> C
  B --> D["寄存器窗口"]
  C --> E["MIPS与SPARC"]
```

---

## 2. PPT 对应关系

| PPT | 核心内容 | 对应笔记 |
|---|---|---|
| Week_12_02 | RISC/CISC principles, register windows, MIPS/SPARC | [[RISC]]、[[CISC]]、[[RISC与CISC对比]]、[[寄存器窗口]]、[[MIPS与SPARC]] |

---

## 3. 题型入口

- [[00_Chapter11_RISC_CISC与处理器设计_题型总览]]
- [[01_RISC与CISC对比简答套路]]
- [[02_RISC性能比较计算套路]]
- [[03_寄存器窗口计算套路]]
