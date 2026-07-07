---
title: Cache替换算法
tags: [计算机组成原理, Cache, 替换算法]
created: 2026-06-27
status: active
english: Cache Replacement Policies
aliases:
  - Replacement Policy
  - LRU
  - FIFO
source:
  - Week_07_02.pptx
---

# Cache替换算法

> [!abstract] 考点大纲
> Replacement policy 只在一个位置有多个候选行时才关键：fully associative 或 set-associative。Direct-mapped cache 没得选，因此没有真正的替换选择。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **Cache 替换算法（Cache Replacement Policy）** 是在 Cache miss 且候选位置已满时，决定哪一行被换出的规则。
>
> **Standard English definition for exam:** A cache replacement policy is a rule used to decide which cache line should be evicted when a cache miss occurs and the target set or cache is full.

---

## 2. 常见算法

| Policy | 中文 | 特点 |
|---|---|---|
| Random | 随机替换 | simplest, unpredictable |
| FIFO | 先进先出 | replaces earliest loaded line |
| LRU | 最近最少使用 | replaces least recently used line |
| LFU | 最不经常使用 | replaces least frequently used line |

---

## 3. LRU 直觉

> [!tip] 直觉轨秘籍
> LRU 的赌法是：最久没用过的块，下一步也最不像会用。它利用的是 temporal locality。

---

## 4. 命中率手算

手算访问序列时，每次访问都标记 hit 或 miss，并同步更新队列顺序。LRU 更新的是“最近使用顺序”，FIFO 更新的是“进入先后顺序”。

> [!example] English Answer Template
> Under LRU, after each access, the referenced block becomes the most recently used block. When the set is full, the least recently used block is evicted.

---

## 5. 易错点

> [!warning] 易错陷阱
> FIFO 命中时不改变进入顺序；LRU 命中时必须更新最近使用顺序。这就是两者手算最容易错的地方。

---

## 6. 关联考点

- [[全相联Cache]]
- [[组相联Cache]]
- [[03_替换算法命中率计算套路]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** A cache replacement algorithm decides which cache block is evicted on a miss.  
> **中文：** 替换算法决定 miss 时踢掉哪个块。

> [!warning] True/False Pitfall
> **English trap:** FIFO is not the same as LRU: FIFO uses arrival time, while LRU uses recent reference history.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| LRU | Least Recently Used | 最近最少使用 |
| FIFO | First-In First-Out | 先进先出 |
| LFU | Least Frequently Used | 最不经常使用 |

