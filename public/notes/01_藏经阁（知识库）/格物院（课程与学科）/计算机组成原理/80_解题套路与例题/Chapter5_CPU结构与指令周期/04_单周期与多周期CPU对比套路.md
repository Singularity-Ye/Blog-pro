---
title: 单周期与多周期CPU对比套路
tags: [计算机组成原理, CPU, 单周期, 多周期, 解题套路]
type: recipe
created: 2026-06-28
status: active
english: Single-cycle vs Multi-cycle CPU Recipe
related_concepts:
  - 指令周期与机器周期
---

# 单周期与多周期CPU对比套路

> [!abstract] 题型定位
> 简答题常问 single-cycle CPU 和 multi-cycle CPU 的优缺点、时钟周期由谁决定、为什么多周期控制更复杂。

---

## 1. 对比表

| Aspect | Single-cycle CPU | Multi-cycle CPU |
|---|---|---|
| Instruction time | one cycle for every instruction | multiple cycles |
| Clock period | determined by slowest instruction | determined by slowest stage |
| Control | simpler | more complex FSM |
| Resource use | more wasteful | better reuse of hardware |

---

## 2. 英文答题模板

> [!example] Answer Template
> In a single-cycle CPU, every instruction completes in one clock cycle, so the clock period must be long enough for the slowest instruction. In a multi-cycle CPU, an instruction is divided into several shorter stages, allowing hardware resources to be reused across cycles, but requiring a more complex control unit.

---

## 3. 关联考点

- [[指令周期与机器周期]]
- [[有限状态机FSM]]
- [[控制器总览]]
