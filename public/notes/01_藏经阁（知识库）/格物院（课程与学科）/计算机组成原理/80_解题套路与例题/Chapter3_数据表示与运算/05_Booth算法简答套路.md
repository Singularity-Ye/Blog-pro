---
title: Booth算法简答套路
tags: [计算机组成原理, Booth算法, 解题套路]
type: recipe
created: 2026-06-27
status: active
english: Booth Algorithm Explanation Recipe
aliases:
  - Booth Algorithm Exam Answer Recipe
related_concepts:
  - Booth算法
  - 乘法器与除法器设计
---

# Booth 算法简答套路

> [!abstract] 题型定位
> 这类题常问：Booth Algorithm 如何处理负数乘法？为什么它比普通部分积法更适合补码乘法？

---

## 1. 必背规则

| Pattern | Operation | Meaning |
|---|---|---|
| `01` | Add multiplicand | start boundary |
| `10` | Subtract multiplicand | end boundary |
| `00` | No operation | outside string |
| `11` | No operation | inside string |

---

## 2. 标准英文答题模板

> [!example] Standard Answer
> Booth Algorithm handles signed two's complement multiplication by examining adjacent bit pairs of the multiplier. The pattern `01` indicates the start of a string of 1s and triggers an addition of the multiplicand, while the pattern `10` indicates the end of the string and triggers a subtraction. Patterns `00` and `11` require no operation. This reduces the number of partial products and correctly handles negative numbers in two's complement representation.

---

## 3. 作答结构

1. 先说对象：two's complement signed multiplication。
2. 再说方法：check adjacent bit pairs。
3. 列出 `01/10/00/11` 规则。
4. 最后说优点：handles signed numbers directly and reduces partial products。

---

## 4. 易错点

> [!warning] 易错陷阱
> 不要只说 “Booth is faster”。必须说明它通过识别连续 1 串边界减少 partial products，并且适用于 two's complement signed integers。

---

## 5. 关联考点

- [[Booth算法]]
- [[乘法器与除法器设计]]
