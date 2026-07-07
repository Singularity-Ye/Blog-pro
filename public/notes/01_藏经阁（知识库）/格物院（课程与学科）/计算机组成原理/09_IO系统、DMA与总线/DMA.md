---
title: DMA
tags: [计算机组成原理, IO, DMA]
created: 2026-06-27
status: active
english: Direct Memory Access
aliases:
  - Direct Memory Access
  - DMA Controller
source:
  - Week_09_02.pptx
---

# DMA

> [!abstract] 考点大纲
> DMA 是大块数据传输的高频简答题。核心句：CPU 只负责初始化和完成通知，实际数据在 device 与 memory 之间由 DMA controller 直接搬运。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **DMA（Direct Memory Access，直接存储器访问）** 是一种由 DMA 控制器直接在外设和主存之间传输数据的 I/O 方式，CPU 只参与初始化和传输完成后的处理。
>
> **Standard English definition for exam:** Direct Memory Access is an I/O technique in which a DMA controller transfers data directly between an I/O device and main memory, while the CPU is involved only in initialization and completion handling.

---

## 2. DMA 控制器核心寄存器

| Register | Function | 中文 |
|---|---|---|
| Memory Address Register | current memory address | 存储器地址 |
| I/O Address Register | device port address | I/O 地址 |
| Byte Counter | remaining bytes/words | 字节计数器 |
| Control/Status Register | start, direction, complete, error | 控制/状态 |

---

## 3. 四阶段传输

1. Initialization: CPU sets memory address, I/O address, length and direction.
2. Data Transfer: DMA controller transfers data directly.
3. Completion Notification: DMA sends an interrupt.
4. Result Verification: CPU checks status and errors.

> [!example] English Answer Template
> In DMA, the CPU initializes the DMA registers and starts the transfer. The DMA controller then transfers the data block directly between the device and memory. After completion, it interrupts the CPU.

---

## 4. 易错点

> [!warning] 易错陷阱
> DMA 不是 CPU 完全不参与。CPU 仍然要设置参数、启动 DMA、响应完成中断，并处理错误状态。

---

## 5. 关联考点

- [[三种IO方式比较]]
- [[总线仲裁]]
- [[02_DMA传输过程简答套路]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** DMA transfers data directly between an I/O device and main memory after CPU initialization.  
> **中文：** DMA 在 CPU 初始化后由控制器直接在 I/O 和主存之间搬数据。

> [!warning] True/False Pitfall
> **English trap:** DMA does not mean the CPU has zero involvement.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| DMA | Direct Memory Access | 直接存储器访问 |
| DMAC | DMA Controller | DMA 控制器 |
| Cycle Stealing | Cycle Stealing | 周期挪用 |

