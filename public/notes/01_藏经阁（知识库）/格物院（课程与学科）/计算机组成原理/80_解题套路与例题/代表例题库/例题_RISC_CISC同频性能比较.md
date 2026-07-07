---
exam_priority: A
exam_rank: 64
title: 例题_RISC_CISC同频性能比较
tags: [计算机组成原理, RISC, CISC, 性能比较, PPT原题]
type: example
created: 2026-07-01
status: active
source:
  - Week_12_02.pptx
related:
  - RISC与超标量_概念速刷
---

# 例题：RISC / CISC 同频性能比较

> [!abstract] 题型定位
> 比较 RISC 与 CISC 时，不能只看 CPI；还要看完成同一高级语句所需的 instruction count。

---

## 0. 考试重点

| 优先级 | 排名 | 来源 | 说明 |
|---|---:|---|---|
| A | 64 | Week_12_02 Exercise | RISC/CISC 性能比较，容易出判断陷阱 |

---

## 1. 题目

A program runs on a CISC machine and a RISC machine with the same clock rate.

- CISC: 1 complex instruction, average CPI = 2.5
- RISC: 4 simple instructions are required to replace that one CISC instruction, average CPI = 1

Which machine is faster for this operation?

---

## 2. 解法

同频率下比较 cycles 即可：

| Machine | Instruction Count | CPI | Total Cycles |
|---|---:|---:|---:|
| CISC | 1 | 2.5 | 2.5 |
| RISC | 4 | 1 | 4 |

因此这组条件下，CISC 更快：

$$
Speedup = \frac{4}{2.5}=1.6
$$

---

## 3. 英文答题模板

> [!example] Answer Template
> Since both machines have the same clock rate, performance can be compared by total clock cycles. The CISC version takes 1 x 2.5 = 2.5 cycles, while the RISC version takes 4 x 1 = 4 cycles. Therefore, in this specific case, the CISC machine is faster.

---

## 4. 易错点

> [!warning] 易错陷阱
> “RISC CPI 更低”不必然代表更快。CPU time depends on instruction count, CPI, and clock cycle time.

---

## 5. 关联套路

- [[RISC与超标量_概念速刷]]
- [[例题_RISC_CISC内存流量比较]]
