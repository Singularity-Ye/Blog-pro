---
exam_priority: S
exam_rank: 31
title: 例题_CPU执行时间与CPI调整
tags: [计算机组成原理, CPU性能, CPI, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_02_01.pptx
related:
  - CPU性能公式
  - 01_CPU执行时间计算套路
---

# 例题：CPU 执行时间与 CPI 调整

> [!abstract] 题型定位
> CPU Time 公式基础题，通常直接考 IC、CPI、clock frequency 的代入和反推。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| S | 31 | CPU Time | 性能公式必刷 |

---

## 1. 题目

A program executes 2 million instructions on a 400 MHz processor with CPI = 2.5.

1. What is the execution time?
2. If execution time needs to be reduced by 30%, what should the new CPI be? Assume clock frequency and instruction count remain unchanged.

---

## 2. 解法

CPU Time:

$$
CPU\ Time=\frac{IC\times CPI}{Clock\ Rate}
$$

原执行时间：

$$
\frac{2\times10^6\times2.5}{400\times10^6}=0.0125s=12.5ms
$$

减少 30% 后：

$$
T_{new}=0.7\times12.5ms=8.75ms
$$

反推 CPI：

$$
CPI_{new}=\frac{T_{new}\times Clock\ Rate}{IC}
$$

$$
=\frac{0.00875\times400\times10^6}{2\times10^6}=1.75
$$

---

## 3. 英文答题模板

> [!example] Answer Template
> The CPU execution time is calculated as instruction count multiplied by CPI divided by clock rate. Since the instruction count and clock rate remain unchanged, reducing execution time by 30% requires reducing CPI by the same proportion.

---

## 4. 关联套路

- [[01_CPU执行时间计算套路]]
- [[CPU性能公式]]
