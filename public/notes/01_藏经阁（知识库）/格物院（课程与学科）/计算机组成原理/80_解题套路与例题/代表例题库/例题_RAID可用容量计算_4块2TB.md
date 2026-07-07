---
exam_priority: A
exam_rank: 56
title: 例题_RAID可用容量计算_4块2TB
tags: [计算机组成原理, RAID, 外存, PPT原题]
type: example
created: 2026-07-01
status: active
source:
  - Week_08_02.pptx
related:
  - 外存与RAID_概念速刷
---

# 例题：RAID 可用容量计算（4 块 2TB）

> [!abstract] 题型定位
> 给定磁盘数量和单盘容量，计算 RAID 0 / 1 / 5 / 6 的 usable capacity。

---

## 0. 考试重点

| 优先级 | 排名 | 来源 | 说明 |
|---|---:|---|---|
| A | 56 | Week_08_02 Exercise | RAID 容量计算，选择/填空/计算小题高频 |

---

## 1. 题目

You have 4 disks, each with 2TB capacity. Calculate usable capacity for:

- RAID 0
- RAID 1
- RAID 5
- RAID 6

---

## 2. 解法

| RAID Level | Usable Capacity | 中文解释 |
|---|---:|---|
| RAID 0 | `4 x 2TB = 8TB` | 无冗余，全部容量可用 |
| RAID 1 | `2TB` | 镜像，按一份完整副本计算 |
| RAID 5 | `(4 - 1) x 2TB = 6TB` | 牺牲 1 块盘等效容量做校验 |
| RAID 6 | `(4 - 2) x 2TB = 4TB` | 牺牲 2 块盘等效容量做双校验 |

---

## 3. 英文答题模板

> [!example] Answer Template
> RAID 0 uses all disks for data, so the usable capacity is 8TB. RAID 1 stores mirrored copies, so the usable capacity is 2TB. RAID 5 uses one disk worth of parity, giving 6TB. RAID 6 uses two disks worth of parity, giving 4TB.

---

## 4. 易错点

> [!warning] 易错陷阱
> RAID 5/6 不是固定“某一块盘”永远做校验，而是等效损失 1 块或 2 块盘的容量。考试计算容量时按 `(N - parity disks) x disk size`。

---

## 5. 关联套路

- [[外存与RAID_概念速刷]]
- [[例题_RAID级别选择与对比]]
