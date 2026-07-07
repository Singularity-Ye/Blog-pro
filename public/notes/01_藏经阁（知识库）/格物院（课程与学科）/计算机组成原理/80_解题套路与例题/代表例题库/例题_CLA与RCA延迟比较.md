---
exam_priority: A
exam_rank: 25
title: 例题_CLA与RCA延迟比较
tags: [计算机组成原理, 加法器, CLA, RCA, ALU, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_10_01.pptx
related:
  - 加法器设计
  - ALU总览
---

# 例题：CLA 与 RCA 延迟比较

> [!abstract] 题型定位
> 解释 carry lookahead adder 为什么比 ripple carry adder 快。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| A | 25 | 加法器比较 | ALU简答高频 |

---

## 1. 题目

Why is a carry lookahead adder faster than a ripple carry adder?

---

## 2. 解法

Ripple Carry Adder 中，carry 必须从低位逐级传播到高位：

$$
Delay=O(n)
$$

Carry Lookahead Adder 预先计算 generate/propagate signals：

$$
G_i=A_iB_i
$$

$$
P_i=A_i\oplus B_i
$$

它能并行推导 carry，减少串行等待：

$$
Delay\approx O(\log n)
$$

---

## 3. 英文答题模板

> [!example] Answer Template
> A ripple carry adder must wait for the carry signal to propagate stage by stage from the least significant bit to the most significant bit. A carry lookahead adder precomputes generate and propagate signals, allowing carries to be computed in parallel and reducing the delay.

---

## 4. 关联考点

- [[加法器设计]]
- [[ALU总览]]
