---
exam_priority: S
exam_rank: 8
title: 例题_BNE控制信号真值表
tags: [计算机组成原理, 控制信号, BNE, 真值表, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_11_02.pptx
related:
  - 控制信号
  - 01_控制信号真值表套路
---

# 例题：BNE 控制信号真值表

> [!abstract] 题型定位
> 在已有 ADD/SUB/LW/SW/BEQ 控制表基础上，扩展 BNE 指令。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| S | 8 | 控制信号 | 控制表核心题 |

---

## 1. 题目

Add `BNE R1, R2, offset` to a single-cycle MIPS-like control signal truth table. Determine RegWrite, RegDst, ALUSrc, MemtoReg, MemRead, MemWrite, Branch/BranchNotEqual and ALUOp.

---

## 2. 解法

BNE compares two registers and updates PC if they are not equal.

| Signal | Value | Reason |
|---|---|---|
| RegWrite | 0 | no register write |
| RegDst | X | no destination register |
| ALUSrc | 0 | both operands from registers |
| MemtoReg | X | no writeback |
| MemRead | 0 | no data memory read |
| MemWrite | 0 | no data memory write |
| Branch / BNE | 1 | conditional branch |
| ALUOp | 01 | subtract to compare |

Branch condition:

$$
PCSrc = BNE \land \lnot Zero
$$

---

## 3. 英文答题模板

> [!example] Answer Template
> BNE does not write a register or access data memory, so RegWrite, MemRead and MemWrite are deasserted. ALUSrc is 0 because both operands come from registers. The ALU performs subtraction to compare the two operands, and the branch is taken when the Zero flag is 0.

---

## 4. 关联套路

- [[01_控制信号真值表套路]]
- [[控制信号]]
