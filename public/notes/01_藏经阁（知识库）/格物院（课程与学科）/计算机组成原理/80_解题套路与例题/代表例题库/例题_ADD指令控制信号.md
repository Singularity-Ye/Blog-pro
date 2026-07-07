---
exam_priority: A
exam_rank: 60
title: 例题_ADD指令控制信号
tags: [计算机组成原理, 控制信号, MIPS, ADD, PPT原题]
type: example
created: 2026-07-01
status: active
source:
  - Week_10_01.pptx
related:
  - 控制信号
  - MIPS控制信号真值表
---

# 例题：ADD 指令控制信号

> [!abstract] 题型定位
> 给定 R-type `ADD R4, R1, R2`，判断单周期数据通路中的核心控制信号。

---

## 0. 考试重点

| 优先级 | 排名 | 来源 | 说明 |
|---|---:|---|---|
| A | 60 | Week_10_01 Exercise | 控制信号表基础题 |

---

## 1. 题目

When executing `ADD R4, R1, R2`, determine the following control signals:

```text
RegWrite, ALUSrc, ALUOp, MemRead, MemWrite, MemtoReg
```

---

## 2. 解法

| Signal | Value | Reason |
|---|---|---|
| RegWrite | 1 | ADD writes ALU result back to register |
| ALUSrc | 0 | second ALU operand comes from register R2 |
| ALUOp | 10 | R-type instruction, operation decided by funct field |
| MemRead | 0 | no data memory read |
| MemWrite | 0 | no data memory write |
| MemtoReg | 0 | write-back value comes from ALU, not memory |

---

## 3. 英文答题模板

> [!example] Answer Template
> For an R-type ADD instruction, both operands come from the register file and the ALU result is written back to the destination register. Therefore, `RegWrite = 1`, `ALUSrc = 0`, `MemRead = 0`, `MemWrite = 0`, and `MemtoReg = 0`.

---

## 4. 易错点

> [!warning] 易错陷阱
> `RegWrite = 1` 是因为结果要写回寄存器；`MemWrite = 0` 是因为 ADD 不写主存。不要把“写回寄存器”和“写内存”混为一谈。

---

## 5. 关联套路

- [[控制信号]]
- [[MIPS控制信号真值表]]
- [[例题_ADD_LW_SW_BEQ完整控制信号表]]
