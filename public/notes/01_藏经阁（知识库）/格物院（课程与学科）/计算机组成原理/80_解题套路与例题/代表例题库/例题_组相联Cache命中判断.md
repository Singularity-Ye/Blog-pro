---
exam_priority: A
exam_rank: 13
title: 例题_组相联Cache命中判断
tags: [计算机组成原理, Cache, 组相联, 命中判断, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_07_01.pptx
related:
  - 组相联Cache
  - 02_Cache映射命中判断套路
---

# 例题：组相联 Cache 命中判断

> [!abstract] 题型定位
> 给定 set-associative cache 的 set 内容和地址字段，判断 hit or miss。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| A | 13 | Cache命中判断 | 映射题核心 |

---

## 1. 题目

A 2-way set-associative cache selects set 3. The two lines in set 3 are:

| Line | Valid | Tag |
|---|---|---|
| 0 | 1 | `0x1A` |
| 1 | 1 | `0x2B` |

The CPU address has tag `0x2B` and set index 3. Is this access a hit or miss?

---

## 2. 解法

Set index = 3，所以只查 set 3。

Set 3 中 line 1:

- Valid = 1
- Stored Tag = `0x2B`
- Address Tag = `0x2B`

Valid bit 有效且 tag 匹配，因此是 cache hit。

---

## 3. 英文答题模板

> [!example] Answer Template
> The set index selects set 3. Within this set, one valid line has a stored tag equal to the address tag 0x2B. Therefore, this access is a cache hit.

---

## 4. 关联套路

- [[02_Cache映射命中判断套路]]
- [[组相联Cache]]
