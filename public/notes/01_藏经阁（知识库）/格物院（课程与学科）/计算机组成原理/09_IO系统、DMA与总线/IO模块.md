---
title: IO模块
tags: [计算机组成原理, IO模块, IO控制器]
created: 2026-06-27
status: active
english: I/O Module
aliases:
  - I/O Module
  - I/O Controller
source:
  - Week_09_01.pptx
---

# IO模块

> [!abstract] 考点大纲
> I/O module 是 CPU 与外设之间的接口层。它负责缓冲、状态报告、控制时序和数据格式转换。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **I/O 模块（I/O Module / I/O Controller）** 是连接系统总线与外设的接口硬件，负责数据缓冲、状态报告、控制时序和数据格式转换。
>
> **Standard English definition for exam:** An I/O module is an interface between the system bus and peripheral devices. It performs data buffering, status reporting, control and timing, and data format conversion.

---

## 2. 常见寄存器

| Register | Function | 中文 |
|---|---|---|
| Data Register | stores input/output data | 数据寄存器 |
| Status Register | reports ready/busy/error/done | 状态寄存器 |
| Control Register | starts/stops/configures device | 控制寄存器 |

---

## 3. 直觉轨解释

> [!tip] 直觉轨秘籍
> I/O 模块像翻译兼前台：CPU 不直接和每种外设说话，而是通过统一寄存器和控制信号让 I/O 模块代为协调。

---

## 4. 英文答题句

> [!example] English Answer Template
> The I/O module hides the details of peripheral devices from the CPU by providing data, status and control registers.

---

## 5. 关联考点

- [[程序查询方式]]
- [[中断驱动IO]]
- [[总线系统]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** An I/O module provides the interface between the system bus and peripheral devices.  
> **中文：** I/O 模块是系统总线和外设之间的接口。

> [!warning] True/False Pitfall
> **English trap:** Data buffering is needed because device speed and system speed often differ.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| I/O | Input/Output | 输入输出 |
| Buffer | Data Buffer | 数据缓冲 |
| Status | Status Register | 状态寄存器 |

