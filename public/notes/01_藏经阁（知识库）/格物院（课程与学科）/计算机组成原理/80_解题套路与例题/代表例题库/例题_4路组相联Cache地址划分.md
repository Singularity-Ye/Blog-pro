---
exam_priority: S
exam_rank: 43
title: 例题_4路组相联Cache地址划分
tags: [计算机组成原理, Cache, 组相联, 地址划分, PPT原题]
type: example
created: 2026-07-01
status: active
source:
  - Week_07_02.pptx
related:
  - 组相联Cache
  - Cache地址划分
---

# 例题：4-way Set Associative Cache 地址划分

> [!abstract] 题型定位
> 给定 32-bit address、4-way set associative cache、capacity 和 block size，求 Tag / Index / Offset。

---

## 0. 考试重点

| 优先级 | 排名 | 来源 | 说明 |
|---|---:|---|---|
| S | 43 | Week_07_02 Exercise 2 | Cache 地址划分必刷变体 |

---

## 1. 题目

Conditions:

- 32-bit address
- 4-way set associative cache
- Cache capacity: `64KB`
- Block size: `64 bytes`

Question: How many bits are needed for Tag, Index, and Offset?

---

## 2. 解法

Block offset:

$$
64B=2^6B
$$

所以：

$$
Offset=6\ bits
$$

Cache lines:

$$
\frac{64KB}{64B}=\frac{2^{16}}{2^6}=2^{10}=1024
$$

4-way means each set has 4 lines:

$$
Sets=\frac{1024}{4}=256=2^8
$$

所以：

$$
Index=8\ bits
$$

Tag:

$$
Tag=32-8-6=18\ bits
$$

---

## 3. 英文答题模板

> [!example] Answer Template
> The block size is 64 bytes, so the block offset is 6 bits. The cache has `64KB / 64B = 1024` lines. Since it is 4-way set associative, the number of sets is `1024 / 4 = 256`, so the set index is 8 bits. Therefore, the tag field is `32 - 8 - 6 = 18` bits.

---

## 4. 易错点

> [!warning] 易错陷阱
> 4-way 不是 4 个 set，而是每个 set 有 4 个 way。必须先算 lines，再除以 4 得到 sets。

---

## 5. 关联套路

- [[组相联Cache]]
- [[Cache地址划分]]
- [[01_Cache地址划分套路]]
- [[例题_Cache地址划分_32位64KB直接映射]]
