---
exam_priority: S
exam_rank: 58
title: 例题_DMA传输4MB_CPU时间比较
tags: [计算机组成原理, DMA, 中断, IO, PPT原题]
type: example
created: 2026-07-01
status: active
source:
  - Week_09_02.pptx
related:
  - IO与DMA_概念速刷
---

# 例题：DMA 传输 4MB 的 CPU 时间比较

> [!abstract] 题型定位
> 比较 interrupt-driven I/O 与 DMA 在大块数据传输时的 CPU overhead。

---

## 0. 考试重点

| 优先级 | 排名 | 来源 | 说明 |
|---|---:|---|---|
| S | 58 | Week_09_02 Exercise | DMA 高价值计算题，和 I/O 方法选择强相关 |

---

## 1. 题目

A disk transfers 4MB of data. The system clock frequency is 2GHz.

- Interrupt-driven I/O: each byte triggers one interrupt, each interrupt costs 100 clock cycles.
- DMA: initialization and completion interrupt cost 200 clock cycles in total.

Compare the CPU time of the two methods.

---

## 2. 解法

数据量：

$$
4MB = 4 \times 1024 \times 1024 = 4{,}194{,}304\ bytes
$$

中断方式 CPU cycles：

$$
4{,}194{,}304 \times 100 = 419{,}430{,}400\ cycles
$$

CPU time：

$$
\frac{419{,}430{,}400}{2 \times 10^9} \approx 0.2097s
$$

DMA CPU time：

$$
\frac{200}{2 \times 10^9}=0.0000001s
$$

---

## 3. 英文答题模板

> [!example] Answer Template
> In interrupt-driven I/O, the CPU handles one interrupt for each byte, so the CPU overhead is proportional to the data size. With DMA, the CPU only initializes the transfer and handles the completion interrupt, so the CPU overhead is almost independent of the block size.

---

## 4. 易错点

> [!warning] 易错陷阱
> DMA does not mean the CPU does nothing. CPU 仍然负责初始化 DMA 传输，并在完成时处理中断；只是不用逐字节参与数据搬运。

---

## 5. 关联套路

- [[IO与DMA_概念速刷]]
- [[例题_DMA与中断方式CPU时间比较]]
- [[例题_ADC采样三种IO开销比较]]
