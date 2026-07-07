---
title: CPU结构、数据通路与指令周期学习路线图
tags: [计算机组成原理, CPU, 数据通路, 指令周期, 学习路线图]
created: 2026-06-27
status: active
english: CPU Datapath and Instruction Cycle Roadmap
source:
  - Week_10_02.pptx
  - Week_11_01.pptx
---

# CPU结构、数据通路与指令周期学习路线图

> [!abstract] 考点大纲
> 本章主线是：CPU 由 datapath 与 control unit 协同执行指令。这里先关注数据如何从 PC、IR、register file、ALU、memory 之间流动；控制器的具体实现放到 [[00_控制器硬布线控制与微程序控制_学习路线图]]。

---

## 1. 学习路线

```mermaid
flowchart TD
  A["CPU整体结构"] --> B["CPU寄存器"]
  B --> C["数据通路"]
  C --> D["指令周期与机器周期"]
  D --> E["取指周期"]
  D --> F["执行周期"]
  D --> G["中断周期"]
```

---

## 2. PPT 对应关系

| PPT | 核心内容 | 对应笔记 |
|---|---|---|
| Week_10_02 | Single-cycle datapath, ADD/LOAD/STORE/BEQ flow | [[数据通路]]、[[执行周期]] |
| Week_11_01 | Controller workflow, FETCH/DECODE/EXECUTE/MEMORY/WRITEBACK | [[指令周期与机器周期]]、[[取指周期]] |

---

## 3. 题型入口

- [[00_Chapter5_CPU结构与指令周期_题型总览]]
- [[01_取指周期微操作套路]]
- [[02_LOAD指令数据通路套路]]
- [[03_控制信号判断套路]]
- [[04_单周期与多周期CPU对比套路]]
