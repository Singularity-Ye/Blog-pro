---
title: IO与DMA概念速刷
tags: [计算机组成原理, IO, DMA, 中断, 概念速刷]
created: 2026-06-30
status: active
english: I/O and DMA Concept Sheet
aliases:
  - IO与DMA_概念速刷
---

# IO与DMA概念速刷

> [!abstract] 考点大纲
> I/O 系统与 DMA 是简答与选择题的常客。重点掌握：三种 I/O 方式（程序查询、中断驱动、DMA）的对比、DMA 的工作流程（特别是周期挪用与中断的区别）以及总线仲裁。

---

## 学术轨定义 / Academic Definition

**直接存储器访问（Direct Memory Access, DMA）** 是一种由 DMA 控制器（DMAC）接管总线，在外设与主存之间直接传输数据的 I/O 控制方式，整个过程无需 CPU 逐字干预。
*   **Standard English definition for exam:** **Direct Memory Access (DMA)** is an I/O technique in which a dedicated DMA controller transfers a block of data directly between an I/O device and main memory, requiring CPU involvement only at the beginning and the end of the transfer.

**中断驱动 I/O（Interrupt-Driven I/O）** 是一种由外设就绪后主动向 CPU 发出中断请求，CPU 暂停当前程序并执行中断服务程序（ISR）来完成数据传送的 I/O 方式。
*   **Standard English definition for exam:** **Interrupt-driven I/O** is an I/O method where the CPU issues an I/O command and continues executing other instructions; the I/O module interrupts the CPU when it is ready to exchange data, avoiding wasteful CPU polling.

**周期挪用 / 周期窃取（Cycle Stealing）** 是 DMA 控制器与 CPU 共享系统总线的一种方式。当外设准备好一个字时，DMA 控制器挪用 CPU 的一个总线周期来传送该字，在此周期内 CPU 暂停访存。
*   **Standard English definition for exam:** **Cycle stealing** is a bus arbitration method where the DMA controller temporarily takes control of the system bus for one bus cycle to transfer a single data word, causing the CPU to delay its memory access for that cycle.

---

## 图解速记 / Mermaid Maps

### 1. Three I/O Methods

```mermaid
flowchart TD
  A["I/O Transfer Method"] --> B["Programmed I/O"]
  A --> C["Interrupt-driven I/O"]
  A --> D["DMA"]
  B --> B1["CPU repeatedly polls device status"]
  B --> B2["CPU moves data by itself"]
  B --> B3["Simple hardware, high CPU cost"]
  C --> C1["CPU issues command and continues other work"]
  C --> C2["Device interrupts CPU when ready"]
  C --> C3["CPU runs ISR to exchange data"]
  D --> D1["CPU initializes DMA controller"]
  D --> D2["DMAC transfers block between I/O and Main Memory"]
  D --> D3["DMAC interrupts CPU after completion"]
```

### 2. DMA Transfer Flow

```mermaid
flowchart TD
  A["CPU programs DMAC"] --> B["Set direction, memory address, device, block length"]
  B --> C["CPU continues executing other instructions"]
  C --> D["I/O device becomes ready"]
  D --> E["DMAC requests system bus"]
  E --> F{"Bus granted?"}
  F -->|"No"| E
  F -->|"Yes"| G["Transfer data directly between I/O and Main Memory"]
  G --> H{"Block finished?"}
  H -->|"No"| E
  H -->|"Yes"| I["DMAC sends interrupt to CPU"]
  I --> J["CPU handles completion"]
```

> [!warning] 判断题关键词
> DMA reduces CPU involvement during the actual data transfer, but it does not mean zero CPU involvement.

---

## 判断题防坑 / True or False Pitfalls

> [!warning] I/O与DMA易错判断题防坑
> 1. **DMA transfers bypass the CPU completely and do not require any CPU execution.**
>    * **Answer:** **False**. The CPU must initialize the DMA controller (transfer direction, memory address, block length) and handle the interrupt sent by the DMA controller upon completion.
> 2. **Interrupt-driven I/O is more efficient than DMA for high-speed, large-block data transfers.**
>    * **Answer:** **False**. DMA is much more efficient because it avoids the high CPU overhead of executing saving/restoring context for every transferred word.
> 3. **During cycle stealing, the DMA controller suspends the CPU clock and stops all CPU operations.**
>    * **Answer:** **False**. The DMA controller only steals the system bus; the CPU can continue executing instructions that do not require external bus accesses (e.g., ALU operations or register access).
> 4. **In vectored interrupts, the CPU must poll all connected I/O devices to identify the interrupt source.**
>    * **Answer:** **False**. In vectored interrupts, the interrupting device directly provides a vector address (interrupt vector) to the CPU, eliminating the need for software polling.

---

## 核心概念对比

### 三种 I/O 传送方式对比

| 传送方式 | CPU 介入时机 | 硬件控制复杂度 |
|---|---|---|
| 程序查询 | 全程轮询，极高 | 极低 |
| 中断驱动 | 发生中断时介入 | 中等 |
| DMA | 仅初始化与结束时 | 极高 |

---

## 双语考点速记 / Bilingual Exam Notes

| English exam sentence | 中文点拨 | 易错词 |
|---|---|---|
| Programmed I/O keeps the CPU busy polling the device status. | 程序查询方式让 CPU 不断轮询设备状态，CPU 负担最高。 | polling |
| Interrupt-driven I/O avoids continuous polling, but the CPU still transfers data in the interrupt service routine. | 中断方式不用一直等，但数据交换仍要 CPU 进 ISR 处理。 | ISR |
| DMA transfers a block directly between an I/O device and main memory after CPU initialization. | DMA 是设备和主存直接搬块，CPU 只负责开头设置和结尾处理。 | directly, initialization |
| DMA does not mean zero CPU involvement. | DMA 不是 CPU 完全不参与。 | zero involvement |
---

## 术语表 / Glossary

| Abbrev. | English | 中文 |
|---|---|---|
| DMA | Direct Memory Access | 直接存储器访问 |
| DMAC | DMA Controller | DMA 控制器 |
| PIO | Programmed Input/Output | 程序控制 I/O |
| IRQ | Interrupt Request | 中断请求 |
| ISR | Interrupt Service Routine | 中断服务程序 |
| PIC | Programmable Interrupt Controller | 可编程中断控制器 |

---

## 关联考点

- [[三种IO方式比较]]
- [[DMA]]
- [[中断驱动IO]]
- [[程序查询方式]]
- [[总线仲裁]]
