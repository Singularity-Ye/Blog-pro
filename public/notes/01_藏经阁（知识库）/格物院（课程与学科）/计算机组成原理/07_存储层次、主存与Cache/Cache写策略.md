---
title: Cache写策略
tags: [计算机组成原理, Cache, 写策略]
created: 2026-06-27
status: active
english: Cache Write Policies
aliases:
  - Write Through
  - Write Back
  - Write Allocate
source:
  - Week_07_02.pptx
---

# Cache写策略

> [!abstract] 考点大纲
> 写策略回答两个问题：write hit 时是否立刻写主存，write miss 时是否把块调入 Cache。考试常考 Write Through vs Write Back、Write Allocate vs No-Write Allocate。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **Cache 写策略（Cache Write Policy）** 是处理写操作时保持 Cache 与主存一致性的规则，包括写命中和写未命中时的数据更新方式。
>
> **Standard English definition for exam:** A cache write policy defines how write operations update the cache and main memory, including what happens on a write hit and on a write miss.

---

## 2. Write Hit 策略

| Policy | 做法 | 优缺点 |
|---|---|---|
| Write Through | 同时写 Cache 和主存 | 简单一致，但写流量大 |
| Write Back | 只写 Cache，置 dirty bit，替换时写回 | 速度快、流量小，但控制复杂 |

---

## 3. Write Miss 策略

| Policy | 做法 | 常见搭配 |
|---|---|---|
| Write Allocate | 先把块调入 Cache，再写 | 常配 Write Back |
| No-Write Allocate | 直接写主存，不调入 Cache | 常配 Write Through |

---

## 4. 英文答题句

> [!example] English Answer Template
> Write-through updates both the cache and main memory on every write, which keeps memory consistent but increases memory traffic. Write-back updates only the cache and writes the block back to memory when it is evicted, so it requires a dirty bit.

---

## 5. 易错点

> [!warning] 易错陷阱
> Write Back 不是永远不写主存，而是“延迟到替换或需要同步时写回”。Dirty bit 正是为了记录这个块是否被修改过。

---

## 6. 关联考点

- [[Cache基本原理]]
- [[Cache替换算法]]
- [[05_Cache写策略简答套路]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** A cache write policy defines how writes to cache are propagated to main memory.  
> **中文：** Cache 写策略决定写 Cache 时主存何时更新。

> [!warning] True/False Pitfall
> **English trap:** Write-through does not normally need a dirty bit; write-back does.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| WT | Write-Through | 写直达 |
| WB | Write-Back | 写回 |
| Dirty Bit | Dirty Bit | 脏位 |

