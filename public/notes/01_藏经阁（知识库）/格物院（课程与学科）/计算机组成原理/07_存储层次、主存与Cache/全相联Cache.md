---
title: 全相联Cache
tags: [计算机组成原理, Cache, 全相联]
created: 2026-06-27
status: active
english: Fully Associative Cache
aliases:
  - Fully Associative Mapping
source:
  - Week_07_01.pptx
---

# 全相联Cache

> [!abstract] 考点大纲
> Fully associative cache 中，主存块可以放入任意 Cache line。它减少 conflict miss，但 tag 比较硬件成本最高。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **全相联 Cache（Fully Associative Cache）** 是一种 Cache 映射方式，其中任意主存块可以放入 Cache 的任意一行，查找时需要并行比较所有有效行的 tag。
>
> **Standard English definition for exam:** A fully associative cache allows any memory block to be placed in any cache line. On each access, the tag must be compared with the tags of all valid cache lines.

---

## 2. 地址格式

| Tag | Block Offset |
|---|---|
| 与所有行并行比较 | 块内定位 |

Fully associative cache has no index field.

---

## 3. 优缺点

| Aspect | 结论 |
|---|---|
| Flexibility | 最高 |
| Conflict Miss | 最少 |
| Hardware Cost | 最高 |
| Replacement Policy | 必须需要 |

---

## 4. 英文答题句

> [!example] English Answer Template
> In a fully associative cache, there is no index field because a block may be placed in any cache line. Therefore, the cache must compare the address tag with all stored tags in parallel.

---

## 5. 关联考点

- [[Cache地址划分]]
- [[Cache替换算法]]
- [[组相联Cache]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** In a fully associative cache, a memory block can be placed in any cache line.  
> **中文：** 全相联中主存块可以放入任意 cache line。

> [!warning] True/False Pitfall
> **English trap:** Fully associative cache has no ordinary index field.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| FA | Fully Associative | 全相联 |
| Tag | Tag Comparison | 标记比较 |
| Conflict Miss | Conflict Miss | 冲突缺失 |

