---
exam_priority: S
exam_rank: 12
title: 例题_Cache地址划分_32位64KB直接映射
tags: [计算机组成原理, Cache, 地址划分, 直接映射, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_06_02.pptx
related:
  - Cache地址划分
  - 01_Cache地址划分套路
---

# 例题：Cache 地址划分（32位地址，64KB直接映射）

> [!abstract] 题型定位
> 给定 address bits、cache capacity、block size 和 mapping method，求 Tag/Index/Offset。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| S | 12 | Cache地址划分 | Cache必刷题 |

---

## 1. 题目

Given a 32-bit physical address, a 64KB direct-mapped cache and a block size of 64 bytes. Find the number of Tag, Index and Offset bits.

---

## 2. 解法

Block size:

$$
64B=2^6B
$$

所以：

$$
Offset=6\ bits
$$

Cache lines:

$$
\frac{64KB}{64B}=\frac{2^{16}}{2^6}=2^{10}
$$

直接映射中：

$$
Index=10\ bits
$$

Tag:

$$
Tag=32-10-6=16\ bits
$$

---

## 3. 英文答题模板

> [!example] Answer Template
> The block size is 64 bytes, so the block offset field requires 6 bits. The cache contains 1024 lines, so the index field requires 10 bits. Therefore, the tag field is 32 minus 10 minus 6, which is 16 bits.
## 3.5. 边界陷阱：如果题目改成 word-addressable

> [!warning] 易错陷阱
> 本题原题说 block size = 64 bytes，默认按 byte-addressable memory 处理，所以 offset = 6 bits。若题目明确说 memory is word-addressable，并且 1 word = 4 bytes，则一个 block 有 $64/4=16$ words，offset 应为 $\log_2 16 = 4$ bits。
>
> **English warning for exam:** If the memory is word-addressable, the offset counts words rather than bytes. For a 64-byte block with 4-byte words, the block contains 16 words, so the offset field is 4 bits instead of 6 bits.


---

## 4. 关联套路

- [[01_Cache地址划分套路]]
- [[Cache地址划分]]
