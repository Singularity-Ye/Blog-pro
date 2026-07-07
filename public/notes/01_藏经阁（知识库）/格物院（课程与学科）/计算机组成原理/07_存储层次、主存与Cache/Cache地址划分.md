---
title: Cache地址划分
tags: [计算机组成原理, Cache, 地址划分, 解题重点]
created: 2026-06-27
status: active
english: Cache Address Partitioning
aliases:
  - Cache Address Fields
  - Tag Index Offset
source:
  - Week_06_02.pptx
  - Week_07_01.pptx
---

# Cache地址划分

> [!abstract] 考点大纲
> Cache 地址划分是本章第一大计算题。所有题都先算 block offset，再算 index 或 set index，剩下才是 tag。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **Cache 地址划分（Cache Address Partitioning）** 是把 CPU 给出的内存地址拆成 tag、index/set index 和 block offset，用于定位 Cache 中的候选行并在块内选择数据。
>
> **Standard English definition for exam:** Cache address partitioning divides a memory address into tag, index or set index, and block offset fields so that the cache can locate a candidate line or set and select the required byte or word within the block.

---

## 2. 三个字段

| Field | 由什么决定 | 作用 |
|---|---|---|
| Block Offset | block size | 块内定位 |
| Index / Set Index | cache lines 或 sets | 找行或找组 |
| Tag | address bits left | 判断是不是目标主存块 |

---

## 3. 计算套路

1. 若 block size = $2^b$ bytes，则 offset = $b$ bits。
2. Direct-mapped cache：若 line 数 = $2^i$，则 index = $i$ bits。
3. Set-associative cache：若 set 数 = $2^s$，则 set index = $s$ bits。
4. Fully associative cache：没有 index 字段。
5. Tag = address bits - index/set index - offset。

---

## 4. 经典演练

> [!example] Example
> A 32-bit address, 32KB direct-mapped cache, 32B block.
>
> $32B = 2^5B$，所以 offset = 5 bits。  
> Cache lines $= 32KB / 32B = 2^{15}/2^5 = 2^{10}$，所以 index = 10 bits。  
> Tag $= 32 - 10 - 5 = 17$ bits。
>
> **English answer template:** Since the block size is 32 bytes, the block offset field is 5 bits. The cache has 1024 lines, so the index field is 10 bits. Therefore, the tag field is 17 bits.

---

## 5. 易错点

> [!warning] 易错陷阱
> 不要拿 Cache 总容量直接算 tag。Cache capacity 先和 block size 一起算 line 数；在组相联中还要除以 associativity 得到 set 数。
## 5.5. Byte-addressable vs Word-addressable

> [!warning] 易错陷阱：先看寻址单位
> 默认题目通常是 **byte-addressable memory**，此时 block offset 选择的是块内的 byte。若题目明确写 **word-addressable memory**，offset 选择的是块内的 word，不能直接用 block size 的 byte 数取对数。
>
> **English warning for exam:** If the memory is byte-addressable, the block offset counts bytes within a block. If the memory is word-addressable, the block offset counts words rather than bytes.

| 寻址方式 | Block size 表述 | Offset 算法 |
|---|---|---|
| Byte-addressable | 64 bytes | $\log_2 64 = 6$ bits |
| Word-addressable, 1 word = 4 bytes | 64 bytes = 16 words | $\log_2 16 = 4$ bits |
| Word-addressable, block already given as 16 words | 16 words | $\log_2 16 = 4$ bits |


---

## 6. 关联考点

- [[直接映射Cache]]
- [[全相联Cache]]
- [[组相联Cache]]
- [[01_Cache地址划分套路]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** Cache address partitioning divides an address into tag, index or set index, and block offset.  
> **中文：** Cache 地址划分就是把地址拆成 tag、index/set index、block offset。

> [!warning] True/False Pitfall
> **English trap:** In word-addressable memory, the block offset counts words rather than bytes.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| Tag | Tag Field | 标记字段 |
| Index | Index Field | 索引字段 |
| Offset | Block Offset | 块内偏移 |

