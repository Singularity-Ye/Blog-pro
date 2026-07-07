---
exam_priority: S
exam_rank: 36
title: 例题_CacheMiss导致CPI增加
tags: [计算机组成原理, Cache, CPI, 性能计算, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_06_02.pptx
  - Week_10_02.pptx
related:
  - AMAT平均访存时间
  - 04_AMAT平均访存时间计算套路
---

# 例题：Cache Miss 导致 CPI 增加

> [!abstract] 题型定位
> 把 cache miss penalty 转换为 extra cycles，再求 actual CPI 或 execution time。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| S | 36 | Cache CPI | 性能综合必刷 |

---

## 1. 题目

A 5-stage pipeline executes 1000 instructions. Ideal CPI = 1.0. 20% of instructions are LOAD instructions. LOAD instructions have 50% cache miss rate. Miss penalty is 10 cycles. Find actual CPI.

---

## 2. 解法

Number of LOAD instructions:

$$
1000\times20\%=200
$$

Cache misses:

$$
200\times50\%=100
$$

Extra cycles:

$$
100\times10=1000
$$

Ideal cycles:

$$
1000\times1=1000
$$

Total cycles:

$$
2000
$$

Actual CPI:

$$
2000/1000=2.0
$$

---

## 3. 英文答题模板

> [!example] Answer Template
> The number of cache misses is the number of load instructions multiplied by the miss rate. Each miss adds the miss penalty to the total cycle count. Therefore, the actual CPI is total cycles divided by the instruction count.

---

## 4. 关联套路

- [[04_AMAT平均访存时间计算套路]]
- [[AMAT平均访存时间]]
