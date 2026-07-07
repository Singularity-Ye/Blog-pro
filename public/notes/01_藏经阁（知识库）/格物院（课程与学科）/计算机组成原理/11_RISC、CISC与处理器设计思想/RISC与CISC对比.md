---
title: RISC与CISC对比
tags: [计算机组成原理, RISC, CISC, 对比]
created: 2026-06-27
status: active
english: RISC vs CISC
aliases:
  - RISC vs CISC
source:
  - Week_12_02.pptx
---

# RISC与CISC对比

> [!abstract] 考点大纲
> RISC/CISC 对比题不要写成“RISC 一定更快”。正确说法是：RISC 更利于流水线和硬布线实现，CISC 指令更复杂但现代处理器常融合两者。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **RISC 与 CISC** 是两种指令集设计思想：RISC 倾向于简单规整指令和寄存器操作，CISC 倾向于复杂指令、多寻址方式和较高语义密度。
>
> **Standard English definition for exam:** RISC and CISC are two instruction set design philosophies. RISC emphasizes simple and regular register-based instructions, while CISC emphasizes complex instructions, many addressing modes and higher semantic density.

---

## 2. 对比表

| Aspect | RISC | CISC |
|---|---|---|
| Instruction set | small and simple | large and complex |
| Instruction length | usually fixed | often variable |
| Addressing modes | few | many |
| Memory access | load/store only | memory-to-memory possible |
| Control | hardwired-friendly | microprogram-friendly |
| Pipelining | easier | harder |

---

## 3. 经典例子

High-level code:

```text
A = B + C
```

CISC may use one complex instruction, while RISC typically uses:

```text
LOAD R1, B
LOAD R2, C
ADD  R3, R1, R2
STORE R3, A
```

---

## 4. 英文答题段

> [!example] English Answer Template
> RISC uses simple, fixed-length instructions and a load/store architecture, which makes decoding and pipelining easier. CISC uses complex instructions and many addressing modes, which can reduce the number of instructions but makes decoding and control more complex.

---

## 5. 关联考点

- [[RISC]]
- [[CISC]]
- [[01_RISC与CISC对比简答套路]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** RISC emphasizes simple fixed-length instructions, while CISC emphasizes richer and more complex instructions.  
> **中文：** RISC 重简单定长；CISC 重复杂丰富。

> [!warning] True/False Pitfall
> **English trap:** RISC and CISC are design tendencies, not absolute labels for every processor.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| RISC | Reduced Instruction Set Computer | 精简指令集 |
| CISC | Complex Instruction Set Computer | 复杂指令集 |
| ISA | Instruction Set Architecture | 指令集体系结构 |

