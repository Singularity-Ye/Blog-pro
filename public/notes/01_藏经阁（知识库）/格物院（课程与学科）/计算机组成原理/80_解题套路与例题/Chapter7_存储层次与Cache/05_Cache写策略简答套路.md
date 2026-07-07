---
title: Cache写策略简答套路
tags: [计算机组成原理, Cache, 写策略, 简答题, 解题套路]
type: recipe
created: 2026-06-28
status: active
english: Cache Write Policy Short Answer Recipe
related_concepts:
  - Cache写策略
---

# Cache写策略简答套路

> [!abstract] 题型定位
> 简答题常要求比较 write-through/write-back 或 explain write-allocate/no-write-allocate。

---

## 1. Write Through vs Write Back

| Policy | English Answer Core |
|---|---|
| Write Through | updates both cache and main memory on every write |
| Write Back | updates cache first and writes back to memory only on eviction |

---

## 2. Write Allocate vs No-Write Allocate

| Policy | English Answer Core |
|---|---|
| Write Allocate | fetches the block into cache on a write miss |
| No-Write Allocate | writes directly to memory on a write miss |

---

## 3. 标准英文段落

> [!example] Answer Template
> Write-through keeps main memory consistent by updating both the cache and memory on every write, but it increases memory traffic. Write-back reduces memory traffic by updating only the cache and writing the modified block back to memory when it is evicted, so it requires a dirty bit.

---

## 4. 关联考点

- [[Cache写策略]]
- [[Cache替换算法]]
