---
exam_priority: S
exam_rank: 15
title: 例题_ADD_LW_SW_BEQ完整控制信号表
tags: [计算机组成原理, 控制信号, 真值表, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_11_01.pptx
  - Week_11_02.pptx
related:
  - 控制信号
  - 01_控制信号真值表套路
---

# 例题：ADD/LW/SW/BEQ 完整控制信号表

> [!abstract] 题型定位
> 单周期 MIPS-like datapath 中最常见的 control signal truth table。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| S | 15 | 控制信号表 | 控制器必刷 |

---

## 1. 题目

Fill the control signal truth table for ADD, LW, SW and BEQ. Signals include RegWrite, RegDst, ALUSrc, MemtoReg, MemRead, MemWrite, Branch and ALUOp.

---

## 2. 解法

| Instruction | RegWrite | RegDst | ALUSrc | MemtoReg | MemRead | MemWrite | Branch | ALUOp |
|---|---|---|---|---|---|---|---|---|
| ADD | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 10 |
| LW | 1 | 0 | 1 | 1 | 1 | 0 | 0 | 00 |
| SW | 0 | X | 1 | X | 0 | 1 | 0 | 00 |
| BEQ | 0 | X | 0 | X | 0 | 0 | 1 | 01 |

---

## 3. 英文答题模板

> [!example] Answer Template
> ADD writes the ALU result back to a register, so RegWrite is asserted and MemRead/MemWrite are deasserted. LW reads memory and writes the loaded value to a register. SW writes register data to memory and does not write back to a register. BEQ compares two registers and updates the PC only when the branch condition is true.

---

## 4. 关联套路

- [[01_控制信号真值表套路]]
- [[控制信号]]
