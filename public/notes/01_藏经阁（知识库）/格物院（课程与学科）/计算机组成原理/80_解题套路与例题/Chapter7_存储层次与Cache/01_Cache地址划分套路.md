---
title: Cache地址划分套路
tags: [计算机组成原理, Cache, 地址划分, 解题套路]
type: recipe
created: 2026-06-28
status: active
english: Cache Address Partitioning Recipe
related_concepts:
  - Cache地址划分
---

# Cache地址划分套路

> [!abstract] 题型定位
> 给定 address bits、Cache capacity、block size、associativity，求 tag/index/offset 位数。

---

## 1. 菜谱步骤

1. 先判断寻址单位：byte-addressable 时按 bytes 算 offset；word-addressable 时按 words 算 offset。
2. Block size = $2^b$ bytes，offset = $b$ bits。
3. Cache lines = cache capacity / block size。
4. Direct-mapped：index = $\log_2(lines)$。
5. N-way set associative：sets = lines / N，set index = $\log_2(sets)$。
6. Fully associative：index = 0。
7. Tag = address bits - index/set index - offset。

---

## 2. 经典演练

> [!example] Example
> 32-bit address, 64KB direct-mapped cache, 64B block.
>
> $64B=2^6B$，所以 offset = 6 bits。  
> Lines $=64KB/64B=2^{16}/2^6=2^{10}$，所以 index = 10 bits。  
> Tag $=32-10-6=16$ bits。
>
> **English answer template:** The block size is 64 bytes, so the offset field is 6 bits. The cache has 1024 lines, so the index field is 10 bits. Therefore, the tag field is 16 bits.

---

## 3. 易错点

> [!warning] 易错陷阱
> 组相联题一定先算 lines，再除以 associativity 得到 sets；不要把 ways 直接当 index。
> [!warning] Byte-addressable / Word-addressable
> 如果题目是 byte-addressable，block offset counts bytes within the block；如果题目是 word-addressable，block offset counts words within the block。
>
> Example: A 64-byte block with 4-byte words contains 16 words. Under word-addressable memory, the offset is $\log_2 16 = 4$ bits, not 6 bits.


---

## 4. 关联考点

- [[Cache地址划分]]
- [[直接映射Cache]]
- [[组相联Cache]]
