---
exam_priority: A
exam_rank: 7
title: 例题_PCIe3x16带宽计算
tags: [计算机组成原理, PCIe, 总线, 带宽, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_09_02.pptx
related:
  - 总线系统
  - 04_总线带宽计算套路
---

# 例题：PCIe 3.0 x16 带宽计算

> [!abstract] 题型定位
> PCIe lane rate、encoding efficiency、lanes、bits-to-bytes 单位换算。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| A | 7 | 总线带宽 | 单位换算常考 |

---

## 1. 题目

What is the effective unidirectional bandwidth of a PCIe 3.0 x16 link? Assume raw rate is 8.0 Gbps per lane and encoding efficiency is 98.4%.

---

## 2. 解法

Raw rate:

$$
8.0\ Gbps/lane \times 16 = 128\ Gbps
$$

Effective bit rate:

$$
128\times0.984=125.952\ Gbps
$$

Convert to GB/s:

$$
125.952/8=15.744\ GB/s
$$

Bidirectional bandwidth:

$$
15.744\times2=31.488\ GB/s
$$

---

## 3. 英文答题模板

> [!example] Answer Template
> The raw data rate is 8.0 Gbps per lane, and there are 16 lanes. After applying the 98.4% encoding efficiency, the effective rate is divided by 8 to convert bits per second into bytes per second. The unidirectional bandwidth is 15.744 GB/s.

---

## 4. 关联套路

- [[04_总线带宽计算套路]]
- [[总线系统]]
