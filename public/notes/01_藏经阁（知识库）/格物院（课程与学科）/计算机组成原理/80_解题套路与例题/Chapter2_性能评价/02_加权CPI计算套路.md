---
title: 加权CPI计算套路
tags: [计算机组成原理, CPI, 解题套路]
type: recipe
created: 2026-06-27
status: active
english: Weighted CPI Calculation Recipe
aliases:
  - Average CPI Calculation Recipe
related_concepts:
  - CPI
  - CPU性能公式
---

# 加权 CPI 计算套路

> [!abstract] 题型定位
> 给出多类指令的 CPI 和 instruction mix，计算 average CPI，再代入 CPU execution time 或 MIPS。

---

## 1. 核心公式

> [!important] Formula
> $$
> \text{CPI}_{avg}=\sum_i \text{CPI}_i \times \text{Instruction Mix}_i
> $$

---

## 2. 菜谱步骤

1. 确认 instruction mix 是否加和为 100%。
2. 每类指令：`CPI × 比例`。
3. 把所有乘积相加得到 average CPI。
4. 如果继续问 CPU Time，再代入 [[CPU性能公式]]。

---

## 3. 经典演练

> [!example] Example
> | Type | CPI | Mix |
> |---|---:|---:|
> | ALU | 1 | 60% |
> | Load/Store | 2 | 18% |
> | Branch | 4 | 12% |
> | Cache Miss | 8 | 10% |
>
> $$
> \text{CPI}_{avg}=1\times0.60+2\times0.18+4\times0.12+8\times0.10=2.24
> $$
>
> **English answer template:** The average CPI is the weighted sum of the CPI of each instruction class. Thus, the average CPI is 2.24 cycles per instruction.

---

## 4. 易错点

> [!warning] 易错陷阱
> instruction mix 用小数参与计算，例如 60% 写成 0.60。不要把 60 直接乘进去。

---

## 5. 关联考点

- [[CPI]]
- [[CPU性能公式]]
