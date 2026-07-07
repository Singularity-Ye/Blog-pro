---
exam_priority: B
exam_rank: 38
title: 例题_JUMP指令数据通路分析
tags: [计算机组成原理, JUMP, 数据通路, PC, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_10_02.pptx
related:
  - 数据通路
  - 指令周期与机器周期
---

# 例题：JUMP 指令数据通路分析

> [!abstract] 题型定位
> 分析 jump instruction 为什么主要修改 PC，不需要寄存器写回或数据存储器访问。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| B | 38 | JUMP数据通路 | 补充题 |

---

## 1. 题目

Analyze the datapath of a MIPS-like JUMP instruction. Which main operations are required?

---

## 2. 解法

JUMP 指令需要：

1. Fetch instruction.
2. Decode target address field.
3. Update PC to jump target.

通常不需要：

- register file read for operands
- ALU arithmetic operation
- data memory access
- register writeback

---

## 3. 英文答题模板

> [!example] Answer Template
> A jump instruction mainly changes the program counter to the target address. It does not need to read operands from the register file, access data memory, or write a result back to a register.

---

## 4. 关联考点

- [[数据通路]]
- [[指令周期与机器周期]]
