---
exam_priority: A
exam_rank: 42
title: 例题_直接映射Cache行数与主存块数
tags: [计算机组成原理, Cache, 直接映射, PPT原题]
type: example
created: 2026-07-01
status: active
source:
  - Week_07_02.pptx
related:
  - 直接映射Cache
  - Cache地址划分
---

# 例题：直接映射 Cache 行数与主存块数

> [!abstract] 题型定位
> 给定主存容量、Cache 容量、block size，计算 Cache rows、main memory blocks，以及每行可能对应多少主存块。

---

## 0. 考试重点

| 优先级 | 排名 | 来源 | 说明 |
|---|---:|---|---|
| A | 42 | Week_07_02 Exercise 1 | Cache 映射基础计算题 |

---

## 1. 题目

Conditions:

- Main Memory: `64KB`
- Cache: `1KB`
- Block Size: `32 bytes`

Questions:

1. How many cache rows are there?
2. How many main memory blocks are there?
3. How many different main memory blocks can each cache row hold?

---

## 2. 解法

Cache rows:

$$
\frac{1KB}{32B}=\frac{1024}{32}=32
$$

Main memory blocks:

$$
\frac{64KB}{32B}=\frac{65536}{32}=2048
$$

Blocks per row in direct mapping:

$$
\frac{2048}{32}=64
$$

---

## 3. 英文答题模板

> [!example] Answer Template
> The cache contains `1KB / 32B = 32` rows. The main memory contains `64KB / 32B = 2048` blocks. Since the cache is direct-mapped, these 2048 memory blocks are mapped onto 32 cache rows, so each cache row can correspond to `2048 / 32 = 64` different memory blocks.

---

## 4. 易错点

> [!warning] 易错陷阱
> “每个 cache row 能装几个主存块”不是同时装 64 个，而是**可能映射到该行的主存块有 64 个**，同一时刻只能放其中一个。

---

## 5. 关联套路

- [[直接映射Cache]]
- [[Cache地址划分]]
- [[01_Cache地址划分套路]]
