---
exam_priority: A
exam_rank: 16
title: 例题_BNE多周期FSM
tags: [计算机组成原理, 控制器, FSM, BNE, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_11_02.pptx
related:
  - 有限状态机FSM
  - 03_LOAD指令FSM套路
---

# 例题：BNE 多周期 FSM

> [!abstract] 题型定位
> 设计 branch instruction 在 multi-cycle CPU 中的 state sequence 和关键控制信号。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| A | 16 | FSM | 控制器进阶题 |

---

## 1. 题目

Design a multi-cycle FSM state sequence for `BNE R1, R2, offset`.

---

## 2. 解法

```mermaid
flowchart LR
  S0["Fetch"] --> S1["Decode"]
  S1 --> S2["Execute: R1 - R2"]
  S2 --> S3["Branch Decision"]
  S3 --> S0
```

| State | Operation | Key Control |
|---|---|---|
| Fetch | fetch instruction and update PC | MemRead, IRWrite, PCWrite |
| Decode | read R1 and R2, sign-extend offset | RegRead |
| Execute | ALU performs R1 - R2 | ALUOp=SUB |
| Branch Decision | if Zero=0, PC <- branch target | BranchNotEqual, PCWriteCond |

---

## 3. 英文答题模板

> [!example] Answer Template
> The BNE instruction first fetches and decodes the instruction, then reads the two source registers. In the execute state, the ALU subtracts the two operands. In the branch decision state, the PC is updated to the branch target if the Zero flag is 0.

---

## 4. 关联套路

- [[有限状态机FSM]]
- [[01_控制信号真值表套路]]
