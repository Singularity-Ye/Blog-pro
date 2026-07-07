---
title: RISC性能比较计算套路
tags: [计算机组成原理, RISC, CISC, 性能比较, 解题套路]
type: recipe
created: 2026-06-28
status: active
english: RISC Performance Comparison Recipe
related_concepts:
  - RISC与CISC对比
---

# RISC性能比较计算套路

> [!abstract] 题型定位
> 给定 CISC 平均 CPI、RISC 平均 CPI、RISC 指令数量膨胀倍数，比较总 cycles。

---

## 1. 菜谱公式

$$
Cycles = Instruction\ Count \times CPI
$$

若 1 条 CISC 指令等价于 $r$ 条 RISC 指令：

$$
Cycles_{RISC}=r \times CPI_{RISC}
$$

$$
Cycles_{CISC}=1 \times CPI_{CISC}
$$

---

## 2. 英文答题模板

> [!example] Answer Template
> Even though RISC has a lower CPI, it may require more instructions than CISC for the same high-level operation. Therefore, we must compare total cycles, not CPI alone.

---

## 3. 关联考点

- [[RISC与CISC对比]]
- [[CPU性能公式]]
