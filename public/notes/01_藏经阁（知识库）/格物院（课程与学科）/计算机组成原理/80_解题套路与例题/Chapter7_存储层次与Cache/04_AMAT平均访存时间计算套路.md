---
title: AMAT平均访存时间计算套路
tags: [计算机组成原理, Cache, AMAT, 解题套路]
type: recipe
created: 2026-06-28
status: active
english: AMAT Calculation Recipe
related_concepts:
  - AMAT平均访存时间
---

# AMAT平均访存时间计算套路

> [!abstract] 题型定位
> 给定 hit time、miss rate、miss penalty，计算 single-level 或 multi-level cache 的 average memory access time。

---

## 1. 单级公式

$$
AMAT = Hit\ Time + Miss\ Rate \times Miss\ Penalty
$$

---

## 2. 多级公式

$$
AMAT = L1\ Hit\ Time + L1\ Miss\ Rate \times (L2\ Hit\ Time + L2\ Miss\ Rate \times Memory\ Penalty)
$$

---

## 3. 经典演练

> [!example] Example
> L1 hit time = 1 cycle, L1 miss rate = 5%, L2 hit time = 10 cycles, L2 miss rate = 20%, memory penalty = 100 cycles.
>
> $$
> AMAT = 1 + 0.05 \times (10 + 0.20 \times 100)=2.5\ cycles
> $$
>
> **English answer template:** The L2 access time is paid only when an L1 miss occurs. Therefore, the total AMAT is the L1 hit time plus the L1 miss rate multiplied by the average L2 access cost.

---

## 4. 易错点

> [!warning] 易错陷阱
> 多级公式不要写成简单相加。L2 代价只有在 L1 miss 时才发生，所以必须乘上 L1 miss rate。

---

## 5. 关联考点

- [[AMAT平均访存时间]]
- [[Cache基本原理]]
