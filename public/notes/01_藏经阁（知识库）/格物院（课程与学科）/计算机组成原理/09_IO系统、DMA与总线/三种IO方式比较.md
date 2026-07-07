---
title: 三种IO方式比较
tags: [计算机组成原理, IO, DMA, 中断]
created: 2026-06-27
status: active
english: Comparison of Three I/O Methods
aliases:
  - Programmed I/O vs Interrupt-Driven I/O vs DMA
source:
  - Week_09_01.pptx
  - Week_09_02.pptx
---

# 三种 I/O 方式比较

> [!abstract] 考点大纲
> 三种 I/O 方式的核心区别是 CPU involvement：programmed I/O 最高，interrupt-driven I/O 居中，DMA 最低。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **三种 I/O 控制方式** 分别是程序查询、中断驱动和 DMA，它们通过不同程度的 CPU 参与来完成外设与主存之间的数据传输。
>
> **Standard English definition for exam:** The three common I/O control methods are programmed I/O, interrupt-driven I/O and DMA. They differ mainly in how much the CPU participates in the data transfer process.

---

## 2. 对比表

| Method | CPU Involvement | Suitable Scenario |
|---|---|---|
| Programmed I/O | polls every byte/word | simple slow devices |
| Interrupt-driven I/O | handles each ready event | keyboard, mouse, small packets |
| DMA | init + completion interrupt | disk, SSD, GPU, large network packets |

---

## 3. 英文答题段

> [!example] English Answer Template
> Programmed I/O is simple but wastes CPU time because the CPU continuously polls the device. Interrupt-driven I/O improves CPU utilization by notifying the CPU only when the device is ready. DMA is best for large block transfers because data moves directly between the device and memory with minimal CPU involvement.

---

## 4. 易错点

> [!warning] 易错陷阱
> 中断适合“小量、随机、实时”的事件；DMA 适合“大块、连续”的数据。不要因为 DMA 高级就把键盘输入也选 DMA。

---

## 5. 关联考点

- [[程序查询方式]]
- [[中断驱动IO]]
- [[DMA]]
- [[01_三种IO方式比较套路]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** Programmed I/O, interrupt-driven I/O, and DMA differ mainly in CPU involvement and hardware complexity.  
> **中文：** 三种 I/O 方式主要区别在 CPU 介入程度和硬件复杂度。

> [!warning] True/False Pitfall
> **English trap:** DMA is best for large block transfers, not programmed I/O.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| PIO | Programmed I/O | 程序控制 I/O |
| IRQ | Interrupt Request | 中断请求 |
| DMA | Direct Memory Access | 直接存储器访问 |

