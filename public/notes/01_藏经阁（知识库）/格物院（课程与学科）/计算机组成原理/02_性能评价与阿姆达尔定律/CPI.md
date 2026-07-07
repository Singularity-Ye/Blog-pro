---
title: CPI
tags: [计算机组成原理, 性能评价, CPI]
created: 2026-06-27
status: active
english: Cycles Per Instruction
aliases:
  - CPI
  - Average Cycles Per Instruction
source:
  - Week_02_01.pptx
---

# CPI

> [!abstract] 考点大纲
> CPI 是性能公式中最容易被低估的一项。它不是“每条指令都固定几个周期”，而是程序执行过程中所有指令的加权平均周期数。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **CPI（Cycles Per Instruction）** 表示执行一条指令平均需要的时钟周期数。对混合指令程序，平均 CPI 等于各类指令 CPI 按执行比例加权求和。
>
> **Standard English definition for exam:** CPI, or Cycles Per Instruction, is the average number of clock cycles required to execute one instruction. For a program with multiple instruction classes, the average CPI is the weighted average of the CPI values of all instruction classes.

---

## 2. 公式

$$
\text{CPI}_{avg} = \sum_{i=1}^{n} \text{CPI}_i \times \frac{IC_i}{IC}
$$

其中 $IC_i$ 是第 $i$ 类指令条数，$IC$ 是总指令条数。

---

## 3. 直觉轨解释

> [!tip] 直觉轨秘籍
> CPI 像“平均每道菜要几分钟”。炒青菜很快，炖牛肉很慢；餐厅平均出餐时间取决于菜单比例，而不是只看某一道菜。

---

## 4. 经典演练

> [!example] Weighted CPI Example
> | Type | CPI | Mix |
> |---|---:|---:|
> | ALU | 1 | 60% |
> | Load/Store Hit | 2 | 18% |
> | Branch | 4 | 12% |
> | Cache Miss | 8 | 10% |
>
> $$
> \text{CPI}_{avg} = 1\times0.60 + 2\times0.18 + 4\times0.12 + 8\times0.10 = 2.24
> $$
>
> **English answer template:** The average CPI is obtained by multiplying each instruction class CPI by its instruction mix and summing all the products. Therefore, the average CPI is 2.24 cycles per instruction.

---

## 5. 易错点

> [!warning] 易错陷阱
> 指令比例必须用“执行中的动态比例”，不是 ISA 手册里有多少种指令。Cache miss 会显著拉高 CPI。

---

## 6. 术语表 / Glossary

| Abbrev. | English | 中文 |
|---|---|---|
| CPI | Cycles Per Instruction | 每指令周期数 |
| IC | Instruction Count | 指令条数 |
| ISA | Instruction Set Architecture | 指令集架构 |
| Mix | Instruction Mix | 指令比例 |

---

## 7. 关联考点

- [[CPU性能公式]]
- [[Cache基本原理]]
- [[流水线性能分析]]
