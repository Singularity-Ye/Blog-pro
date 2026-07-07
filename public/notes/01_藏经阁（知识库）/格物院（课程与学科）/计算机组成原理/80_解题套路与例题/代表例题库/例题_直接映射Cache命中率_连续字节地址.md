---
exam_priority: A
exam_rank: 44
title: 例题_直接映射Cache命中率_连续字节地址
tags: [计算机组成原理, Cache, 命中率, 直接映射, PPT原题]
type: example
created: 2026-07-01
status: active
source:
  - Week_07_02.pptx
related:
  - 直接映射Cache
  - 局部性原理
---

# 例题：直接映射 Cache 命中率（连续字节地址）

> [!abstract] 题型定位
> 给定 byte address sequence、direct-mapped cache、rows 和 block size，追踪 hit / miss 并计算 hit rate。

---

## 0. 考试重点

| 优先级 | 排名 | 来源 | 说明 |
|---|---:|---|---|
| A | 44 | Week_07_02 Exercise 3 | Cache 命中率基础追踪 |

---

## 1. 题目

Address sequence (byte addresses):

```text
0, 4, 8, 12, 16, 20, 24, 28
```

Cache:

- Direct mapped
- 4 rows
- 16 bytes per block

Calculate the hit rate.

---

## 2. 解法

Block size = 16 bytes，所以：

- Address `0, 4, 8, 12` 属于 block 0
- Address `16, 20, 24, 28` 属于 block 1

访问追踪：

| Address | Block | Hit/Miss | 原因 |
|---:|---:|---|---|
| 0 | 0 | Miss | 第一次访问 block 0 |
| 4 | 0 | Hit | block 0 已在 Cache 中 |
| 8 | 0 | Hit | 同一 block |
| 12 | 0 | Hit | 同一 block |
| 16 | 1 | Miss | 第一次访问 block 1 |
| 20 | 1 | Hit | block 1 已在 Cache 中 |
| 24 | 1 | Hit | 同一 block |
| 28 | 1 | Hit | 同一 block |

Hit count = 6，total accesses = 8：

$$
Hit\ Rate=\frac{6}{8}=75\%
$$

---

## 3. 英文答题模板

> [!example] Answer Template
> With a block size of 16 bytes, addresses 0, 4, 8, and 12 belong to the same memory block, and addresses 16, 20, 24, and 28 belong to the next block. The first access to each block is a miss, while the following accesses within the same block are hits. Therefore, there are 6 hits out of 8 accesses, so the hit rate is 75%.

---

## 4. 易错点

> [!warning] 易错陷阱
> 题目给的是 byte addresses，不是 block numbers。先用 block size 把地址归到 memory block，再判断 hit/miss。

---

## 5. 关联套路

- [[直接映射Cache]]
- [[局部性原理]]
- [[例题_FIFO与LRU命中率追踪]]

