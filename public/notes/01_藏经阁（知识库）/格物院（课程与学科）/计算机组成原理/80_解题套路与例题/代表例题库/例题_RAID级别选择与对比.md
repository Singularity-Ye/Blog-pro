---
exam_priority: B
exam_rank: 11
title: 例题_RAID级别选择与对比
tags: [计算机组成原理, RAID, 外部存储, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_08_02.pptx
related:
  - RAID总览
  - 01_RAID级别对比套路
---

# 例题：RAID 级别选择与对比

> [!abstract] 题型定位
> 根据 performance、capacity、fault tolerance 选择 RAID level。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| B | 11 | RAID | 补充章概念题 |

---

## 1. 题目

Choose an appropriate RAID level for each case:

1. Maximum performance is required and data loss is acceptable.
2. High reliability is required and 50% capacity utilization is acceptable.
3. One disk failure must be tolerated with reasonable capacity efficiency.

---

## 2. 解法

| Case | RAID Level | Reason |
|---|---|---|
| maximum performance, no redundancy | RAID 0 | striping only |
| high reliability, 50% capacity acceptable | RAID 1 | mirroring |
| tolerate one disk failure | RAID 5 | distributed parity |

---

## 3. 英文答题模板

> [!example] Answer Template
> RAID 0 should be selected when performance is the main goal and no fault tolerance is required. RAID 1 should be selected when reliability is more important than capacity efficiency. RAID 5 provides a balance by using distributed parity to tolerate one disk failure.

---

## 4. 关联套路

- [[01_RAID级别对比套路]]
- [[RAID总览]]
