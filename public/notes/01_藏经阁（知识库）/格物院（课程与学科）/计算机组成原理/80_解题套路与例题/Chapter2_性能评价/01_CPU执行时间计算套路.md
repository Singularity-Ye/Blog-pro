---
title: CPU执行时间计算套路
tags: [计算机组成原理, CPU时间, 解题套路]
type: recipe
created: 2026-06-27
status: active
english: CPU Execution Time Calculation Recipe
aliases:
  - CPU Time Calculation Recipe
related_concepts:
  - CPU性能公式
  - CPI
---

# CPU 执行时间计算套路

> [!abstract] 题型定位
> 给定 instruction count、CPI、clock rate 或 cycle time，计算 CPU execution time，或反推目标 CPI / clock rate。

---

## 1. 核心公式

> [!important] Formula
> $$
> \text{CPU Time} = \text{IC} \times \text{CPI} \times \text{Cycle Time}
> $$
>
> $$
> \text{CPU Time} = \frac{\text{IC} \times \text{CPI}}{\text{Clock Rate}}
> $$

---

## 2. 菜谱步骤

1. 统一单位：MHz/GHz 转 Hz，ns 转 s。
2. 判断题目给的是 `Cycle Time` 还是 `Clock Rate`。
3. 代入 CPU Time 公式。
4. 比较机器时，用执行时间小者性能更好。

---

## 3. 经典演练

> [!example] Example
> A program executes 2 million instructions on a 400 MHz processor with CPI = 2.5.
>
> $$
> \text{CPU Time}=\frac{2\times10^6\times2.5}{400\times10^6}=0.0125s
> $$
>
> **English answer template:** The CPU execution time is calculated by multiplying instruction count and CPI, then dividing by the clock rate. Therefore, the execution time is 0.0125 seconds.

---

## 4. 易错点

> [!warning] 易错陷阱
> `400 MHz = 400 × 10^6 Hz`，不是 `400 × 10^3 Hz`。单位错一位，整题全偏。

---

## 5. 关联考点

- [[CPU性能公式]]
- [[CPI]]
