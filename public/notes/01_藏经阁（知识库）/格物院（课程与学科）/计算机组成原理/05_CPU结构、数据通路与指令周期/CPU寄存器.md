---
title: CPU寄存器
tags: [计算机组成原理, CPU, 寄存器]
created: 2026-06-27
status: active
english: CPU Registers
aliases:
  - CPU Registers
  - PC
  - IR
  - MAR
  - MDR
source:
  - Week_10_02.pptx
  - Week_11_01.pptx
---

# CPU寄存器

> [!abstract] 考点大纲
> 寄存器是指令执行微操作的主语。考试写微操作时，PC、IR、MAR、MDR/MBR、general-purpose registers 必须能顺手写出来。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **CPU 寄存器（CPU Registers）** 是 CPU 内部的小容量高速存储单元，用于保存指令地址、当前指令、访存地址、访存数据、操作数和中间结果。
>
> **Standard English definition for exam:** CPU registers are small and fast storage locations inside the CPU used to hold instruction addresses, current instructions, memory addresses, memory data, operands and intermediate results.

---

## 2. 高频寄存器

| Abbrev. | English | 中文 |
|---|---|---|
| PC | Program Counter | 程序计数器 |
| IR | Instruction Register | 指令寄存器 |
| MAR | Memory Address Register | 存储器地址寄存器 |
| MDR / MBR | Memory Data/Buffer Register | 存储器数据/缓冲寄存器 |
| GPR | General-Purpose Register | 通用寄存器 |
| PSW | Program Status Word | 程序状态字 |

---

## 3. 英文答题句

> [!example] English Answer Template
> The program counter stores the address of the next instruction, while the instruction register stores the instruction currently being executed.

---

## 4. 易错点

> [!warning] 易错陷阱
> MAR 放的是“地址”，MDR/MBR 放的是“数据”。`PC -> MAR` 是把下一条指令地址送去访存，`Memory -> MDR -> IR` 才是指令内容进入 CPU。

---

## 5. 关联考点

- [[取指周期]]
- [[数据通路]]
- [[关键寄存器速记]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** CPU registers are small, fast storage locations inside the processor.  
> **中文：** 寄存器是 CPU 内部最快的小容量存储单元。

> [!warning] True/False Pitfall
> **English trap:** User-visible registers and control/status registers are not the same category.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| GPR | General-Purpose Register | 通用寄存器 |
| PSW | Program Status Word | 程序状态字 |
| SP | Stack Pointer | 栈指针 |

