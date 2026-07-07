---
title: AMAT平均访存时间
tags: [计算机组成原理, Cache, AMAT, 性能评价]
created: 2026-06-27
status: active
english: Average Memory Access Time
aliases:
  - AMAT
  - Average Memory Access Time
source:
  - Week_06_01.pptx
  - Week_06_02.pptx
  - Week_08_01.pptx
---

# AMAT平均访存时间

> [!abstract] 考点大纲
> AMAT 是 Cache 性能计算的核心公式。单级公式必须熟，二级公式注意 miss rate 的嵌套关系。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **平均访存时间（Average Memory Access Time, AMAT）** 是一次内存访问在考虑 Cache 命中和未命中后所需的平均时间。
>
> **Standard English definition for exam:** Average Memory Access Time is the expected time required for a memory access, taking both cache hits and cache misses into account.

---

## 2. 单级 Cache 公式

$$
AMAT = Hit\ Time + Miss\ Rate \times Miss\ Penalty
$$

> [!example] Example
> Hit time = 2 ns, miss rate = 5%, miss penalty = 80 ns.
>
> $$
> AMAT = 2 + 0.05 \times 80 = 6\ ns
> $$

---

## 3. 二级 Cache 公式

$$
AMAT = L1\ Hit\ Time + L1\ Miss\ Rate \times (L2\ Hit\ Time + L2\ Miss\ Rate \times Memory\ Penalty)
$$

Global miss rate:

$$
Global\ Miss\ Rate = L1\ Miss\ Rate \times L2\ Miss\ Rate
$$

---

## 4. CPI Stall 公式

$$
Actual\ CPI = Ideal\ CPI + Memory\ Accesses\ per\ Instruction \times Miss\ Rate \times Miss\ Penalty
$$

---

## 5. 英文答题句

> [!example] English Answer Template
> The average memory access time is equal to the cache hit time plus the miss rate multiplied by the miss penalty. Therefore, reducing either the miss rate or the miss penalty can improve memory performance.

---

## 6. 易错点

> [!warning] 易错陷阱
> Miss rate 要用小数代入，不要把 5% 写成 5。多级 Cache 中 L2 miss rate 通常是在 L1 miss 之后的 local miss rate，global miss rate 才是二者相乘。

---

## 7. 术语表 / Glossary

| English | 中文 | 说明 |
|---|---|---|
| AMAT | 平均访存时间 | Cache 性能期望值 |
| Hit Time | 命中时间 | Cache 命中访问时间 |
| Miss Rate | 未命中率 | misses / accesses |
| Miss Penalty | 未命中代价 | 访问下一级的额外时间 |
| Global Miss Rate | 全局未命中率 | 多级 Cache 总未命中概率 |

---

## 8. 关联考点

- [[Cache基本原理]]
- [[存储层次结构]]
- [[04_AMAT平均访存时间计算套路]]
