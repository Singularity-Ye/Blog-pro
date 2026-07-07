---
title: MIPS与SPARC
tags: [计算机组成原理, RISC, MIPS, SPARC]
created: 2026-06-27
status: active
english: MIPS and SPARC
aliases:
  - MIPS
  - SPARC
source:
  - Week_12_02.pptx
---

# MIPS与SPARC

> [!abstract] 考点大纲
> MIPS 和 SPARC 是典型 RISC 架构。MIPS 强调固定 32-bit 指令、load/store、三操作数格式；SPARC 以 register windows 著称。

---

## 1. MIPS

| Feature | Meaning |
|---|---|
| 32 general-purpose registers | register-centric |
| fixed 32-bit instruction format | easy decoding |
| load/store architecture | only LOAD/STORE access memory |
| delayed branch | branch delay slot |
| 3-operand format | ADD R1, R2, R3 |

---

## 2. SPARC

| Feature | Meaning |
|---|---|
| register windows | fast procedure calls |
| 8 IN + 8 LOCAL + 8 OUT visible | windowed register organization |
| CWP / SWP | current/saved window pointer |
| trap on overflow/underflow | save/restore windows |

---

## 3. 关联考点

- [[RISC]]
- [[寄存器窗口]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** MIPS and SPARC are representative RISC architectures.  
> **中文：** MIPS 和 SPARC 都是典型 RISC 架构。

> [!warning] True/False Pitfall
> **English trap:** SPARC is known for register windows, while MIPS is known for a simple load/store style.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| MIPS | Microprocessor without Interlocked Pipeline Stages | MIPS 架构 |
| SPARC | Scalable Processor Architecture | SPARC 架构 |
| RISC | Reduced Instruction Set Computer | 精简指令集计算机 |

