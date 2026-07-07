---
title: LOAD指令数据通路套路
tags: [计算机组成原理, CPU, LOAD, 数据通路, 解题套路]
type: recipe
created: 2026-06-28
status: active
english: LOAD Datapath Recipe
related_concepts:
  - 数据通路
---

# LOAD指令数据通路套路

> [!abstract] 题型定位
> 分析 `LOAD R1, offset(R2)` 的数据流、阶段和控制信号。

---

## 1. 阶段序列

| Stage | Data Flow |
|---|---|
| Fetch | PC -> Instruction Memory -> IR |
| Decode | read R2 and sign-extend offset |
| Execute | R2 + offset -> ALU result |
| Memory | DataMemory[ALU result] -> MDR |
| Write Back | MDR -> R1 |

---

## 2. 英文答题模板

> [!example] Answer Template
> For a LOAD instruction, the base register is read from the register file and the offset is sign-extended. The ALU adds the base register and the offset to compute the effective address. Then data memory is read and the loaded value is written back to the destination register.

---

## 3. 关联考点

- [[数据通路]]
- [[执行周期]]
- [[01_有效地址EA计算套路]]
