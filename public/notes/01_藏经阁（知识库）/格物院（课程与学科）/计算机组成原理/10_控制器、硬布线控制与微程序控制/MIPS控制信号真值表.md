---
title: MIPS控制信号真值表
tags: [计算机组成原理, MIPS, 控制信号, 真值表, 硬布线控制器]
created: 2026-06-30
status: active
english: MIPS Control Signals Truth Table
aliases:
  - MIPS Control Signals Truth Table
  - Control Signal Truth Table
source:
  - Week_11_02.pptx
related:
  - 控制信号
  - 硬布线控制器
  - 01_控制信号真值表套路
  - 例题_ADD_LW_SW_BEQ完整控制信号表
  - 例题_BNE控制信号真值表
---

# MIPS控制信号真值表

> [!abstract] 考点大纲
> 这页是硬布线控制器的“一图流”背诵表：先判断 instruction type，再填 RegDst、ALUSrc、MemtoReg、RegWrite、MemRead、MemWrite、Branch、Jump 和 ALUOp。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **MIPS 控制信号真值表（MIPS Control Signals Truth Table）** 把每类指令需要打开或关闭的数据通路控制信号系统列出，用于说明控制器如何把 opcode 翻译成寄存器写入、ALU 输入选择、存储器读写和分支跳转行为。
>
> **Standard English definition for exam:** A MIPS control signal truth table specifies which datapath control signals are asserted for each instruction class, showing how the control unit translates an opcode into register writes, ALU input selection, memory accesses, and branch or jump decisions.

---

## 2. 一图流总表

| Instruction | RegDst | ALUSrc | MemtoReg | RegWrite | MemRead | MemWrite | Branch | Jump | ALUOp1 | ALUOp0 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| R-type ADD/SUB | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 |
| LW | 0 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |
| SW | X | 1 | X | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| BEQ | X | 0 | X | 0 | 0 | 0 | 1 | 0 | 0 | 1 |
| J | X | X | X | 0 | 0 | 0 | 0 | 1 | X | X |

> [!warning] Don't-care 规则
> `X` 表示 don't care：该指令不会使用这个信号控制的结果，所以考试中可以写 `X`，也可以按老师 PPT 的约定写成 0。若题目没有设置 `Jump` 列，J 指令通常单独讨论。

---

## 3. 每个信号的英文释义

| Signal | Standard English explanation |
|---|---|
| RegDst | Selects the destination register field for register write-back. |
| ALUSrc | Selects whether the second ALU operand comes from a register or an immediate value. |
| MemtoReg | Selects whether the value written back to the register file comes from memory or the ALU result. |
| RegWrite | Determines whether data is written to the register file. |
| MemRead | Enables a read operation from data memory. |
| MemWrite | Enables a write operation to data memory. |
| Branch | Indicates that the instruction is a conditional branch. |
| Jump | Indicates that the next PC should come from the jump target address. |
| ALUOp | Encodes the general ALU operation class and is further decoded with the funct field for R-type instructions. |

---

## 4. 卷面判断口诀

| 指令 | 先问什么 | 快速判断 |
|---|---|---|
| R-type | 写寄存器吗？用立即数吗？ | 写 rd，不访存，ALUOp = 10。 |
| LW | 要算地址、读内存、写寄存器吗？ | ALUSrc、MemRead、MemtoReg、RegWrite 全开。 |
| SW | 要算地址、写内存吗？ | ALUSrc、MemWrite 开，RegWrite 关。 |
| BEQ | 要比较两个寄存器并可能改 PC 吗？ | ALUSrc 关，Branch 开，ALUOp = 01。 |
| J | 是否无条件跳转？ | Jump 开，其余写寄存器和访存信号关闭。 |

> [!example] English Answer Template
> For `LW`, ALUSrc is asserted to calculate the effective address using the immediate offset. MemRead and MemtoReg are asserted because data is read from memory and written back to the register file. RegWrite is also asserted because the loaded value updates a destination register.

---

## 5. 关联考点

- [[控制信号]]
- [[硬布线控制器]]
- [[01_控制信号真值表套路]]
- [[例题_ADD_LW_SW_BEQ完整控制信号表]]
- [[例题_BNE控制信号真值表]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** A control signal truth table specifies which datapath signals are asserted for each instruction type.  
> **中文：** 控制信号真值表说明每类指令该打开哪些控制信号。

> [!warning] True/False Pitfall
> **English trap:** Don't-care signals are not used by that instruction.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| RegWrite | Register Write | 寄存器写使能 |
| ALUSrc | ALU Source | ALU 输入选择 |
| MemRead | Memory Read | 存储器读 |

