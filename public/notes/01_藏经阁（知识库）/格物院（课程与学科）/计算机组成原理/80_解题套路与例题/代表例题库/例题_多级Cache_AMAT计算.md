---
exam_priority: S
exam_rank: 14
title: 例题_多级Cache_AMAT计算
tags: [计算机组成原理, Cache, AMAT, 多级Cache, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_08_01.pptx
related:
  - AMAT平均访存时间
  - 04_AMAT平均访存时间计算套路
---

# 例题：多级 Cache 的 AMAT 计算

> [!abstract] 题型定位
> 二级 Cache AMAT 题，注意 L2 access cost 只有在 L1 miss 时才发生。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| S | 14 | AMAT | 存储性能必刷 |

---

## 1. 题目

L1 hit time = 1 cycle, L1 miss rate = 5%, L2 hit time = 10 cycles, L2 miss rate = 20%, memory penalty = 100 cycles. Calculate AMAT.

---

## 2. 解法

多级 AMAT 公式：

$$
AMAT=L1HitTime+L1MissRate\times(L2HitTime+L2MissRate\times MemoryPenalty)
$$

代入：

$$
AMAT=1+0.05\times(10+0.20\times100)
$$

$$
=1+0.05\times30=2.5\ cycles
$$

---

## 3. 英文答题模板

> [!example] Answer Template
> The L2 access cost is paid only when an L1 miss occurs. Therefore, the AMAT is the L1 hit time plus the L1 miss rate multiplied by the average L2 access cost. The result is 2.5 cycles.

---

## 4. 关联套路

- [[04_AMAT平均访存时间计算套路]]
- [[AMAT平均访存时间]]
