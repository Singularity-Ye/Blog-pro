---
exam_priority: A
exam_rank: 68
title: 例题_流水线CacheMiss执行时间综合
tags: [计算机组成原理, 流水线, CacheMiss, CPI, PPT原题]
type: example
created: 2026-07-01
status: active
source:
  - Week_10_01.pptx
related:
  - CPU与流水线_概念速刷
  - Cache与存储层次_概念速刷
---

# 例题：流水线 + Cache Miss 执行时间综合

> [!abstract] 题型定位
> 将 ideal CPI、load 比例、cache miss rate、miss penalty 合并计算 total cycles 和 execution time。

---

## 0. 考试重点

| 优先级 | 排名 | 来源 | 说明 |
|---|---:|---|---|
| A | 68 | Week_10_01 Exercise | 流水线与 Cache 性能综合题 |

---

## 1. 题目

A 5-stage pipeline has:

- Clock frequency: 2GHz
- Total instructions: 1000
- 20% are LOAD instructions
- LOAD miss rate: 50%
- Cache miss penalty: 10 cycles
- Ideal CPI: 1

Calculate total execution time.

---

## 2. 解法

Ideal cycles:

$$
1000 \times 1 = 1000
$$

LOAD instructions:

$$
1000 \times 20\% = 200
$$

Cache misses:

$$
200 \times 50\% = 100
$$

Extra cycles:

$$
100 \times 10 = 1000
$$

Total cycles:

$$
1000 + 1000 = 2000
$$

Execution time:

$$
\frac{2000}{2 \times 10^9} = 1\mu s
$$

---

## 3. 英文答题模板

> [!example] Answer Template
> The ideal pipeline takes one cycle per instruction, so the ideal cycle count is 1000 cycles. Cache misses add extra stall cycles. Since 20% of the instructions are loads and 50% of loads miss in the cache, there are 100 misses. With a 10-cycle miss penalty, the extra cost is 1000 cycles, so the total is 2000 cycles.

---

## 4. 易错点

> [!warning] 易错陷阱
> Miss rate 只作用在 LOAD instructions 上，不是作用在全部 instructions 上。先算 LOAD 数量，再算 miss 数量。

---

## 5. 关联套路

- [[CPU与流水线_概念速刷]]
- [[Cache与存储层次_概念速刷]]
- [[例题_CacheMiss导致CPI增加]]
- [[例题_3级与5级流水线性能比较]]
