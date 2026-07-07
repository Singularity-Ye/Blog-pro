---
exam_priority: A
exam_rank: 18
title: 例题_ADC采样三种IO开销比较
tags: [计算机组成原理, IO, DMA, 性能计算, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_09_02.pptx
related:
  - 三种IO方式比较
  - 03_IO性能开销计算套路
---

# 例题：ADC 采样三种 I/O 开销比较

> [!abstract] 题型定位
> 比较 programmed I/O、interrupt-driven I/O、DMA 在连续采样任务中的 CPU cycles。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| A | 18 | I/O开销 | DMA应用题 |

---

## 1. 题目

An embedded system collects 1000 samples from an ADC. Each sample is 2 bytes. Programmed I/O costs 20 cycles per poll, interrupt-driven I/O costs 80 cycles per interrupt, and DMA initialization plus completion costs 150 cycles. Compare CPU cycles of the three methods.

---

## 2. 解法

Total bytes:

$$
1000\times2=2000\ bytes
$$

Programmed I/O:

$$
2000\times20=40000\ cycles
$$

Interrupt-driven I/O:

$$
2000\times80=160000\ cycles
$$

DMA:

$$
150\ cycles
$$

DMA 节省非常明显，适合这种连续缓冲采集。

---

## 3. 英文答题模板

> [!example] Answer Template
> Programmed I/O and interrupt-driven I/O handle each byte separately, so their CPU overhead is proportional to the number of bytes. DMA transfers the whole block after initialization, so the CPU overhead is only 150 cycles.

---

## 4. 关联套路

- [[03_IO性能开销计算套路]]
- [[三种IO方式比较]]
