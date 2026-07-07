---
title: Cache基本原理
tags: [计算机组成原理, Cache, 存储系统]
created: 2026-06-27
status: active
english: Cache Fundamentals
aliases:
  - Cache Memory
source:
  - Week_06_02.pptx
---

# Cache基本原理

> [!abstract] 考点大纲
> Cache 是位于 CPU 与 main memory 之间的小容量高速存储器。考试常问 hit/miss、hit time、miss penalty、valid bit、tag 与 cache line。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **Cache（高速缓存）** 是位于 CPU 和主存之间的小容量高速存储器，用来保存主存中近期可能被再次访问的块，从而降低平均访存时间。
>
> **Standard English definition for exam:** Cache memory is a small and fast memory located between the CPU and main memory. It stores recently or frequently used memory blocks to reduce the average memory access time.

---

## 2. 基本术语

| Term | 中文 | 含义 |
|---|---|---|
| Hit | 命中 | 目标块在 Cache 中 |
| Miss | 未命中 | 目标块不在 Cache 中 |
| Hit Time | 命中时间 | 命中时访问 Cache 的时间 |
| Miss Penalty | 未命中代价 | 从下一级取回块的额外时间 |
| Valid Bit | 有效位 | 表示该行内容是否有效 |
| Tag | 标记 | 判断该行是否对应目标主存块 |

---

## 3. Cache 行结构

```mermaid
flowchart LR
  V["Valid Bit"] --> T["Tag"]
  T --> D["Data Block"]
```

---

## 4. 命中判断流程

1. CPU gives a memory address.
2. Cache extracts tag, index/set index and block offset.
3. The indexed line or set is searched.
4. If valid bit is 1 and tag matches, it is a cache hit.
5. Otherwise, it is a cache miss and the block must be fetched from lower memory.

> [!example] English Answer Template
> A cache hit occurs when the valid bit is set and the tag stored in the selected cache line matches the tag field of the CPU address.

---

## 5. 术语表 / Glossary

| English | 中文 | 说明 |
|---|---|---|
| Cache Line | Cache行 | 保存一个主存块 |
| Block | 块 | 主存与 Cache 交换单位 |
| Tag | 标记 | 标识主存块高位地址 |
| Valid Bit | 有效位 | 判断行内容是否有效 |
| Miss Penalty | 未命中代价 | 下一级存储访问代价 |

---

## 6. 关联考点

- [[Cache地址划分]]
- [[直接映射Cache]]
- [[组相联Cache]]
- [[AMAT平均访存时间]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** Cache memory stores recently used blocks to exploit locality and reduce average memory access time.  
> **中文：** Cache 保存最近访问的块，利用局部性降低平均访存时间。

> [!warning] True/False Pitfall
> **English trap:** A cache hit is not guaranteed just because the data was used once before.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| Hit | Cache Hit | 缓存命中 |
| Miss | Cache Miss | 缓存缺失 |
| AMAT | Average Memory Access Time | 平均访存时间 |

