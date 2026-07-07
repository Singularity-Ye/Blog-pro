---
exam_priority: C
exam_rank: 40
title: 例题_ARM是否纯RISC
tags: [计算机组成原理, ARM, RISC, CISC, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_12_02.pptx
related:
  - RISC
  - RISC与CISC对比
---

# 例题：ARM 是否是纯 RISC

> [!abstract] 题型定位
> 了解型 research question，用来理解现代处理器常融合 RISC/CISC 特征。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| C | 40 | ARM架构 | 了解扩展 |

---

## 1. 题目

Is ARM a pure RISC architecture? Mention some features that make it not completely pure.

---

## 2. 解法

ARM 整体属于 RISC 风格：

- load/store architecture
- large register usage
- relatively simple instructions

但它也有一些不完全“纯 RISC”的特征：

- conditional execution
- multiple register load/store
- Thumb compressed instruction mode
- flexible second operand with barrel shifter

---

## 3. 英文答题模板

> [!example] Answer Template
> ARM is mostly a RISC architecture because it uses a load/store design and relatively simple instructions. However, it is not a purely minimal RISC design because it includes features such as conditional execution, multiple register load/store instructions, Thumb compressed instructions, and a flexible barrel shifter operand.

---

## 4. 关联考点

- [[RISC]]
- [[RISC与CISC对比]]
