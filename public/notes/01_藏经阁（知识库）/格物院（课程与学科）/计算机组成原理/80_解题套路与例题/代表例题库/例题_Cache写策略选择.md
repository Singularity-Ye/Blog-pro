---
exam_priority: A
exam_rank: 28
title: 例题_Cache写策略选择
tags: [计算机组成原理, Cache, 写策略, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_07_02.pptx
related:
  - Cache写策略
  - 05_Cache写策略简答套路
---

# 例题：Cache 写策略选择

> [!abstract] 题型定位
> 比较 write-through/write-back 与 write-allocate/no-write-allocate。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| A | 28 | Cache写策略 | 简答常考 |

---

## 1. 题目

Compare write-through and write-back. Which one reduces memory traffic, and what extra bit does it require?

---

## 2. 解法

Write-through:

- 每次写 Cache 时也写 main memory。
- 一致性简单，但 memory traffic 大。

Write-back:

- 先只写 Cache。
- 替换 dirty block 时才写回 memory。
- 减少 memory traffic，但需要 dirty bit。

---

## 3. 英文答题模板

> [!example] Answer Template
> Write-through updates both the cache and main memory on every write, so it is simple but increases memory traffic. Write-back updates only the cache first and writes the block back to memory when it is evicted, so it reduces memory traffic but requires a dirty bit.

---

## 4. 关联套路

- [[05_Cache写策略简答套路]]
- [[Cache写策略]]
