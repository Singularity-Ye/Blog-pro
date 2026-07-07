---
title: Chapter7 存储层次与Cache题型总览
tags: [计算机组成原理, Cache, 解题套路, 题型总览]
type: problem-index
created: 2026-06-28
status: active
english: Chapter 7 Memory Hierarchy and Cache Problem Index
---

# Chapter7 存储层次与 Cache 题型总览

> [!abstract] 题型定位
> 本章题型可以压成四类：地址划分、映射命中判断、替换算法手算、AMAT 性能计算。写策略通常以简答题出现。

---

## 1. 题型地图

| # | 题型 | 对应套路 |
|---|---|---|
| 1 | Cache 地址划分 | [[01_Cache地址划分套路]] |
| 2 | Cache 映射与命中判断 | [[02_Cache映射命中判断套路]] |
| 3 | FIFO/LRU 命中率计算 | [[03_替换算法命中率计算套路]] |
| 4 | AMAT 单级/多级计算 | [[04_AMAT平均访存时间计算套路]] |
| 5 | Write policy 简答 | [[05_Cache写策略简答套路]] |

---

## 2. 先背公式

$$
AMAT = Hit\ Time + Miss\ Rate \times Miss\ Penalty
$$

$$
\text{Offset bits}=\log_2(Block\ Size)
$$

$$
\text{Index bits}=\log_2(Number\ of\ Lines)
$$

---

## 3. 关联考点

- [[00_存储层次主存与Cache_学习路线图]]
- [[Cache地址划分]]
- [[AMAT平均访存时间]]
