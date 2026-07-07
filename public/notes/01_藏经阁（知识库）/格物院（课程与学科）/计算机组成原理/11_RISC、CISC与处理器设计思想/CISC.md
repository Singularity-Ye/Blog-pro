---
title: CISC
tags: [计算机组成原理, CISC, 处理器设计]
created: 2026-06-27
status: active
english: Complex Instruction Set Computer
aliases:
  - Complex Instruction Set Computer
source:
  - Week_12_02.pptx
---

# CISC

> [!abstract] 考点大纲
> CISC 的关键词是 complex instructions、many addressing modes、variable-length instructions、memory-to-memory operations、microprogrammed control。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **CISC（Complex Instruction Set Computer）** 是一种采用大量复杂指令和多种寻址方式，试图用硬件指令直接支持高级语言操作的处理器体系结构。
>
> **Standard English definition for exam:** CISC is a processor architecture with a large set of complex instructions and many addressing modes, often designed to support high-level language operations directly in hardware.

---

## 2. 典型特征

| Feature | Explanation |
|---|---|
| Complex instructions | one instruction may do multi-step work |
| Variable length | instruction size can vary |
| Many addressing modes | flexible operand access |
| Memory-to-memory operations | ALU operation may access memory directly |
| Microcode | complex control often implemented by microprograms |

---

## 3. 关联考点

- [[RISC与CISC对比]]
- [[微程序控制器]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** CISC provides complex instructions and rich addressing modes.  
> **中文：** CISC 指令复杂、寻址方式丰富。

> [!warning] True/False Pitfall
> **English trap:** CISC is not usually the simplest pipeline-friendly design.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| CISC | Complex Instruction Set Computer | 复杂指令集计算机 |
| Microcode | Microcode | 微代码 |
| Addressing Mode | Addressing Mode | 寻址方式 |

