---
title: RISC
tags: [计算机组成原理, RISC, 处理器设计]
created: 2026-06-27
status: active
english: Reduced Instruction Set Computer
aliases:
  - Reduced Instruction Set Computer
  - Load/Store Architecture
source:
  - Week_12_02.pptx
---

# RISC

> [!abstract] 考点大纲
> RISC 的关键词是 simple instructions、fixed instruction length、load/store architecture、large register file、hardwired control、pipeline-friendly。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **RISC（Reduced Instruction Set Computer）** 是一种采用少量、简单、规整且适合流水线执行的指令作为核心设计思想的处理器体系结构。
>
> **Standard English definition for exam:** RISC is a processor architecture that uses a small set of simple, regular instructions designed for fast execution and efficient pipelining.

---

## 2. 四个设计原则

| Principle | Meaning |
|---|---|
| One instruction per cycle | simple instructions execute quickly |
| Register-to-register operations | ALU operations use registers |
| Load/store architecture | only LOAD/STORE access memory |
| Simple instruction formats | fixed length, fixed fields |

---

## 3. 英文答题句

> [!example] English Answer Template
> RISC simplifies the instruction set so that instructions can be decoded and executed quickly. This makes hardwired control and instruction pipelining easier to implement.

---

## 4. 关联考点

- [[RISC与CISC对比]]
- [[流水线基本原理]]
- [[硬布线控制器]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** RISC uses simple instructions and often follows a load/store architecture.  
> **中文：** RISC 指令简单，通常 load/store 架构。

> [!warning] True/False Pitfall
> **English trap:** RISC does not mean every program executes fewer instructions.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| RISC | Reduced Instruction Set Computer | 精简指令集计算机 |
| Load/Store | Load/Store Architecture | 载入/存储架构 |
| Pipeline | Pipeline | 流水线 |

