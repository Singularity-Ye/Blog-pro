---
exam_priority: A
exam_rank: 49
title: 例题_程序查询IO打印机CPU开销
tags: [计算机组成原理, IO, 程序查询, CPU开销, PPT原题]
type: example
created: 2026-07-01
status: active
source:
  - Week_09_01.pptx
related:
  - 程序查询方式
  - IO模块
---

# 例题：程序查询 I/O 打印机 CPU 开销

> [!abstract] 题型定位
> 给定 CPU frequency、poll cycles、device speed，计算 polling overhead 和 CPU utilization。

---

## 0. 考试重点

| 优先级 | 排名 | 来源 | 说明 |
|---|---:|---|---|
| A | 49 | Week_09_01 Exercise 1 | I/O 性能计算补卡 |

---

## 1. 题目

A system uses programmed I/O to control a printer:

- CPU frequency: `2 GHz`
- One poll requires: `200 cycles`
- Printer speed: `10 characters/second`
- Each transfer: `1 byte`

Questions:

1. How many polls per second does the CPU perform?
2. What is the CPU overhead for polling in cycles/second?
3. What is the CPU utilization?

---

## 2. 解法

若按每个字符轮询一次估算：

$$
Polls/sec=10
$$

Polling overhead:

$$
10 \times 200 = 2000\ cycles/sec
$$

CPU cycles per second:

$$
2GHz = 2 \times 10^9\ cycles/sec
$$

CPU utilization:

$$
\frac{2000}{2\times10^9}=10^{-6}=0.0001\\%
$$

---

## 3. 英文答题模板

> [!example] Answer Template
> If the CPU polls once for each character, the printer requires 10 polls per second. Each poll costs 200 cycles, so the polling overhead is `10 × 200 = 2000` cycles per second. Since the CPU runs at 2 GHz, the utilization is `2000 / (2 × 10^9) = 0.000001`, or `0.0001%`.

---

## 4. 易错点

> [!warning] 易错陷阱
> 如果题目额外给定 polling frequency，就用题目给定频率；如果只给设备速度，常按每次传输一次轮询估算，并说明假设。

---

## 5. 关联套路

- [[程序查询方式]]
- [[IO模块]]
- [[IO与DMA_概念速刷]]
