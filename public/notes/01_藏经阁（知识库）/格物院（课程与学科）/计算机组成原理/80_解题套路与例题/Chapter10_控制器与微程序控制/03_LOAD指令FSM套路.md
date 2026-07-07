---
title: LOAD指令FSM套路
tags: [计算机组成原理, 控制器, FSM, LOAD, 解题套路]
type: recipe
created: 2026-06-28
status: active
english: LOAD Instruction FSM Recipe
related_concepts:
  - 有限状态机FSM
---

# LOAD指令 FSM 套路

> [!abstract] 题型定位
> 要求设计或解释 `LW R1, 100(R2)` 的多周期 FSM 状态。

---

## 1. 状态序列

| State | Operation | Main Control Signals |
|---|---|---|
| Fetch | PC -> MAR, memory read, IR write, PC increment | MemRead, IRWrite, PCWrite |
| Decode | decode opcode, read R2, sign-extend offset | RegRead |
| Execute | ALU calculates R2 + offset | ALUOp=ADD |
| Memory | read memory data into MDR | MemRead, MDRWrite |
| Writeback | write MDR to R1 | RegWrite |

---

## 2. 英文答题模板

> [!example] Answer Template
> The LOAD instruction goes through Fetch, Decode, Execute, Memory and Writeback states. In the Execute state, the ALU calculates the effective address by adding the base register and the offset. In the Memory state, data is read from memory, and in the Writeback state the data is written into the destination register.

---

## 3. 关联考点

- [[有限状态机FSM]]
- [[02_LOAD指令数据通路套路]]
