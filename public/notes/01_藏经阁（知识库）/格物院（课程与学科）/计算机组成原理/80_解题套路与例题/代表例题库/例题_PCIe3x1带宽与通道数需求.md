---
exam_priority: A
exam_rank: 20
title: 例题_PCIe3x1带宽与通道数需求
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

# 例题：PCIe 3.0 x1 带宽与通道数需求

> [!abstract] 题型定位
> 计算 PCIe single-lane effective bandwidth，并根据目标带宽估算 lanes。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| A | 20 | PCIe带宽 | 带宽计算进阶 |

---

## 1. 题目

PCIe 3.0 x1 has a raw data rate of 8.0 Gbps. With 128b/130b encoding, what is the effective data rate in MB/s? If a graphics card needs 20 GB/s, how many PCIe 3.0 lanes are needed?

---

## 2. 解法

Encoding efficiency:

$$
\frac{128}{130}=0.9846
$$

Effective bit rate:

$$
8.0\times\frac{128}{130}=7.877\ Gbps
$$

Convert to MB/s:

$$
7.877\times10^9/8/10^6=984.6\ MB/s
$$

Required lanes:

$$
\frac{20000}{984.6}\approx20.3
$$

至少需要 21 lanes；实际 PCIe 常见配置没有 x21，所以需要更高代际或更宽配置。

---

## 3. 英文答题模板

> [!example] Answer Template
> The effective bit rate is the raw rate multiplied by the encoding efficiency. After converting bits per second to bytes per second, one PCIe 3.0 lane provides about 984.6 MB/s. A 20 GB/s requirement would need about 20.3 lanes, so at least 21 lanes are required theoretically.

---

## 4. 关联套路

- [[04_总线带宽计算套路]]
- [[总线系统]]
