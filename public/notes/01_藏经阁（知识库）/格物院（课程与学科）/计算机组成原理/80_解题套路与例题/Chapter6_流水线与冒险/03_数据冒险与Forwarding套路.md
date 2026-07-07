---
title: 数据冒险与Forwarding套路
tags: [计算机组成原理, 流水线, 数据冒险, Forwarding, 解题套路]
type: recipe
created: 2026-06-28
status: active
english: Data Hazard and Forwarding Recipe
related_concepts:
  - 数据冒险
---

# 数据冒险与 Forwarding 套路

> [!abstract] 题型定位
> 判断 RAW hazard 是否能用 forwarding 解决，是否需要插入 stall。

---

## 1. 判断步骤

1. 找出后一条指令读取的寄存器。
2. 检查前面指令是否写同一个寄存器。
3. 若 ALU result 已在 EX/MEM 或 MEM/WB 可用，通常可 forwarding。
4. 若是 load-use hazard，通常需要 1-cycle stall。

---

## 2. Load-use 经典句

> [!example] Answer Template
> Forwarding cannot completely eliminate this load-use hazard because the loaded data is available only after the MEM stage, while the following instruction needs it in the EX stage. Therefore, one stall cycle is required.

---

## 3. 关联考点

- [[数据冒险]]
- [[流水线性能分析]]
