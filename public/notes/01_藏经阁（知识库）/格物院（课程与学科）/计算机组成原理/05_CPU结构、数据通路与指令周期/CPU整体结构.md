---
title: CPU整体结构
tags: [计算机组成原理, CPU, 数据通路, 控制单元]
created: 2026-06-27
status: active
english: CPU Organization
aliases:
  - CPU Organization
  - CPU Structure
source:
  - Week_10_02.pptx
  - Week_11_01.pptx
---

# CPU整体结构

> [!abstract] 考点大纲
> CPU 题最重要的分工是：datapath 负责“数据能走哪里”，control unit 负责“什么时候让哪条路打开”。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **CPU（Central Processing Unit）** 是执行程序指令的核心部件，通常由数据通路、控制单元、寄存器组和 ALU 等部分组成。
>
> **Standard English definition for exam:** The CPU is the central component that executes program instructions. It consists mainly of the datapath, the control unit, registers and the arithmetic logic unit.

---

## 2. 核心部件

| Component | English Function | 中文理解 |
|---|---|---|
| Datapath | transfers and processes data | 数据流动路线 |
| Control Unit | generates control signals | 发号施令 |
| Register File | stores operands and results | 临时高速存储 |
| ALU | performs arithmetic and logic operations | 算术逻辑运算 |
| PC / IR | manages instruction flow | 指令流入口 |

---

## 3. 直觉轨解释

> [!tip] 直觉轨秘籍
> 数据通路像道路系统，控制器像红绿灯和调度员。道路本身不决定车什么时候走，控制信号决定哪条路在某个周期打开。

---

## 4. 关联考点

- [[数据通路]]
- [[CPU寄存器]]
- [[控制器总览]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** The CPU contains registers, an ALU, internal datapaths, and a control unit.  
> **中文：** CPU 由寄存器、ALU、内部数据通路和控制器协同组成。

> [!warning] True/False Pitfall
> **English trap:** The control unit does not perform arithmetic operations; the ALU does.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| ALU | Arithmetic Logic Unit | 算术逻辑单元 |
| CU | Control Unit | 控制单元 |
| Datapath | Datapath | 数据通路 |

