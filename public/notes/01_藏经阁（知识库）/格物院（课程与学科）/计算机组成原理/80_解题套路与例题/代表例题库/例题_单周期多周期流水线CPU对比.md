---
exam_priority: A
exam_rank: 39
title: 例题_单周期多周期流水线CPU对比
tags: [计算机组成原理, CPU, 单周期, 多周期, 流水线, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_11_01.pptx
related:
  - 指令周期与机器周期
  - 04_单周期与多周期CPU对比套路
---

# 例题：单周期、多周期与流水线 CPU 对比

> [!abstract] 题型定位
> 控制器/CPU 设计思想简答题，比较 single-cycle、multi-cycle 和 pipelined CPU。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| A | 39 | CPU设计对比 | 综合简答 |

---

## 1. 题目

Compare single-cycle, multi-cycle and pipelined CPU designs.

---

## 2. 解法

| Design | Key Idea | Trade-off |
|---|---|---|
| Single-cycle | every instruction completes in one long cycle | simple but cycle time fixed by slowest instruction |
| Multi-cycle | instruction split into several shorter states | better resource reuse but more complex control |
| Pipelined | overlap stages of multiple instructions | higher throughput but hazards must be handled |

---

## 3. 英文答题模板

> [!example] Answer Template
> A single-cycle CPU completes every instruction in one clock cycle, so the clock period must be long enough for the slowest instruction. A multi-cycle CPU divides instructions into shorter stages and reuses hardware across cycles. A pipelined CPU overlaps different stages of multiple instructions to improve throughput, but it must handle pipeline hazards.

---

## 4. 关联套路

- [[04_单周期与多周期CPU对比套路]]
- [[流水线基本原理]]
