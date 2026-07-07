---
title: 直接映射Cache
tags: [计算机组成原理, Cache, 直接映射]
created: 2026-06-27
status: active
english: Direct-Mapped Cache
aliases:
  - Direct Mapping
source:
  - Week_07_01.pptx
---

# 直接映射Cache

> [!abstract] 考点大纲
> Direct-mapped cache 中，每个主存块只能放入唯一一个 Cache line。优点是硬件简单，缺点是 conflict miss 可能严重。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **直接映射 Cache（Direct-Mapped Cache）** 是一种 Cache 映射方式，其中主存块 $j$ 只能映射到 Cache 行 $i = j \bmod m$，$m$ 为 Cache 行数。
>
> **Standard English definition for exam:** A direct-mapped cache is a cache organization in which each main memory block can be placed in exactly one cache line, usually determined by the block number modulo the number of cache lines.

---

## 2. 地址格式

| Tag | Index | Block Offset |
|---|---|---|
| 判断是不是目标块 | 选择唯一 Cache line | 块内定位 |

---

## 3. 命中判断

```mermaid
flowchart TD
  A["CPU Address"] --> B["Use Index to select one cache line"]
  B --> C["Check Valid Bit"]
  C --> D["Compare Tag"]
  D --> E["Hit or Miss"]
```

---

## 4. 直觉轨解释

> [!tip] 直觉轨秘籍
> 直接映射像固定座位制。每个主存块只有一个指定座位，查找特别快；但两个常用块如果抢同一个座位，就会互相挤掉。

---

## 5. 英文答题句

> [!example] English Answer Template
> In a direct-mapped cache, the index field selects exactly one cache line. A hit occurs only if the valid bit is set and the tag stored in that line matches the tag field of the address.

---

## 6. 关联考点

- [[Cache地址划分]]
- [[Cache替换算法]]
- [[02_Cache映射命中判断套路]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** In a direct-mapped cache, each memory block maps to exactly one cache line.  
> **中文：** 直接映射中每个主存块只能去唯一一行。

> [!warning] True/False Pitfall
> **English trap:** Direct mapping is simple but may suffer many conflict misses.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| DM | Direct Mapped | 直接映射 |
| Line | Cache Line | 缓存行 |
| Index | Index Field | 索引字段 |

