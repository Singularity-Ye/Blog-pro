---
exam_priority: S
exam_rank: 6
title: 例题_DMA与中断方式CPU时间比较
tags: [计算机组成原理, DMA, IO, 性能计算, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_09_02.pptx
related:
  - DMA
  - 03_IO性能开销计算套路
---

# 例题：DMA 与中断方式 CPU 时间比较

> [!abstract] 题型定位
> 计算 interrupt-driven I/O 和 DMA 的 CPU overhead，说明为什么大块传输适合 DMA。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| S | 6 | DMA性能 | I/O计算题高频 |

---

## 1. 题目

A disk transfers 4 MB data. CPU frequency is 2 GHz. Interrupt-driven I/O triggers one interrupt per byte, and each interrupt costs 100 cycles. DMA initialization plus completion interrupt costs 200 cycles. Calculate the CPU time of both methods.

---

## 2. 解法

Data size:

$$
4MB=4\times1024\times1024=4,194,304\ bytes
$$

Interrupt-driven cycles:

$$
4,194,304\times100=419,430,400\ cycles
$$

CPU time:

$$
419,430,400 / 2\times10^9 = 0.2097\ s
$$

DMA CPU time:

$$
200 / 2\times10^9 = 0.0000001\ s = 0.1\mu s
$$

---

## 3. 英文答题模板

> [!example] Answer Template
> In interrupt-driven I/O, each byte causes one interrupt, so the CPU overhead is the number of bytes multiplied by the interrupt cost. In DMA, the CPU only pays the initialization and completion overhead, so the CPU time is dramatically smaller.

---

## 4. 关联套路

- [[03_IO性能开销计算套路]]
- [[DMA]]
