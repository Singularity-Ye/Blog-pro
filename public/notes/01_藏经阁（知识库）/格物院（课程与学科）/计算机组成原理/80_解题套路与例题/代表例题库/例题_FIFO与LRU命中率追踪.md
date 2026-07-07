---
exam_priority: S
exam_rank: 5
title: 例题_FIFO与LRU命中率追踪
tags: [计算机组成原理, Cache, FIFO, LRU, 命中率, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_07_02.pptx
related:
  - Cache替换算法
  - 03_替换算法命中率计算套路
---

# 例题：FIFO 与 LRU 命中率追踪

> [!abstract] 题型定位
> 给定访问序列和 Cache 容量，手算 FIFO/LRU 的 hit、miss 与 hit rate。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| S | 5 | Cache替换 | 手算题高频 |

---

## 1. 题目

A fully associative cache can hold 3 blocks. Given the block reference string:

```text
1, 2, 3, 1, 4, 1, 2, 5
```

Calculate the hit rate using LRU replacement.

---

## 2. 解法

| Access | Cache after access | Hit/Miss |
|---|---|---|
| 1 | 1 | Miss |
| 2 | 1,2 | Miss |
| 3 | 1,2,3 | Miss |
| 1 | 2,3,1 | Hit |
| 4 | 3,1,4 | Miss |
| 1 | 3,4,1 | Hit |
| 2 | 4,1,2 | Miss |
| 5 | 1,2,5 | Miss |

Hits = 2, total accesses = 8:

$$
Hit\ Rate=2/8=25\%
$$

---

## 3. 英文答题模板

> [!example] Answer Template
> Under LRU, after each access the referenced block becomes the most recently used block. When the cache is full, the least recently used block is evicted. In this sequence, there are 2 hits out of 8 accesses, so the hit rate is 25%.

---

## 4. 关联套路

- [[03_替换算法命中率计算套路]]
- [[Cache替换算法]]
