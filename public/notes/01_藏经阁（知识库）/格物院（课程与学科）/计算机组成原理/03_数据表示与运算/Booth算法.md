---
title: Booth算法
tags: [计算机组成原理, Booth算法, 补码乘法, 乘法器]
created: 2026-06-27
status: active
english: Booth Algorithm
aliases:
  - Booth Algorithm
  - Booth Multiplication
  - Two's Complement Multiplication
source:
  - Week_10_01.pptx
---

# Booth算法

> [!abstract] 考点大纲
> Booth Algorithm 是带符号补码乘法的核心算法。考试重点通常不是手算超长乘法，而是解释它为什么能处理负数、如何利用 `01/10/00/11` 模式减少部分积。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **Booth 算法（Booth Algorithm）** 是一种用于补码整数乘法的算法。它通过检查乘数相邻位对的模式，将连续的 1 串转换为一次加法和一次减法，从而直接支持带符号补码乘法并减少部分积数量。
>
> **Standard English definition for exam:** Booth Algorithm is a multiplication algorithm for two's complement signed integers. It examines adjacent bit pairs of the multiplier and converts consecutive strings of 1s into one addition and one subtraction, allowing signed multiplication to be performed directly and reducing the number of partial products.

---

## 2. 位对规则

| 位对 | 操作 | 含义 |
|---|---|---|
| `01` | `A <- A + M` | 1 串开始 |
| `10` | `A <- A - M` | 1 串结束 |
| `00` | no operation | 串外 |
| `11` | no operation | 串中 |

随后执行 arithmetic shift right。

---

## 3. 直觉轨解释

> [!tip] 直觉轨秘籍
> Booth 算法像看一段连续亮灯。普通乘法每看到一个亮灯都搬一次货；Booth 只看“灯从灭变亮”和“灯从亮变灭”的边界，在边界做加减，把一整串亮灯压缩处理。

---

## 4. 为什么普通部分积法处理补码负数会错

普通无符号乘法把每个 `1` 都解释为正权值 $2^i$。但补码最高位具有负权含义，负数不能直接按无符号部分积展开。

> [!example] English Answer Template
> Straightforward unsigned partial-product multiplication does not work for negative two's complement numbers, because the most significant bit has negative weight. Booth Algorithm solves this problem by detecting bit patterns in the multiplier and performing addition or subtraction at the boundaries of consecutive 1s.

---

## 5. 算术右移

Booth Algorithm 中的 right shift 是 arithmetic shift：最高位符号位保持不变，以保留补码数的符号。

---

## 6. 易错点

> [!warning] 易错陷阱
> `01` 和 `10` 的加减方向不要背反。按 Week_10_01 课件规则：`01` 执行 `A <- A + M`，`10` 执行 `A <- A - M`。并且移位必须是 arithmetic shift，不是 logical shift。

---

## 7. 术语表 / Glossary

| English | 中文 | 说明 |
|---|---|---|
| Booth Algorithm | Booth算法 | 补码乘法 |
| Multiplicand | 被乘数 | M |
| Multiplier | 乘数 | Q |
| Partial Product | 部分积 | 中间项 |
| Arithmetic Shift | 算术移位 | 保留符号位 |
| Two's Complement | 补码 | 带符号整数表示 |

---

## 8. 关联考点

- [[乘法器与除法器设计]]
- [[原码反码补码]]
- [[补码加减法与溢出判断]]
- [[ALU总览]]
