---
title: DMA传输过程简答套路
tags: [计算机组成原理, DMA, 简答题, 解题套路]
type: recipe
created: 2026-06-28
status: active
english: DMA Transfer Process Recipe
related_concepts:
  - DMA
---

# DMA传输过程简答套路

> [!abstract] 题型定位
> 要求说明 DMA controller 如何完成一次 block transfer。

---

## 1. 四步法

1. CPU initializes DMA registers: memory address, I/O address, count, direction.
2. CPU starts DMA and continues other work.
3. DMA controller transfers data directly between device and memory.
4. DMA interrupts CPU after completion; CPU checks status.

---

## 2. 英文答题模板

> [!example] Answer Template
> During a DMA transfer, the CPU first initializes the DMA controller by setting the memory address, I/O address, transfer count and direction. The DMA controller then takes over the bus and transfers the data block directly between the device and memory. When the transfer is complete, it sends an interrupt to the CPU.

---

## 3. 关联考点

- [[DMA]]
- [[总线仲裁]]
