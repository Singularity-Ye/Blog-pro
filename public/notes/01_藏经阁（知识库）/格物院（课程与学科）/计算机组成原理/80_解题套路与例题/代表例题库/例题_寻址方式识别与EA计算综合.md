---
exam_priority: S
exam_rank: 33
title: 例题_寻址方式识别与EA计算综合
tags: [计算机组成原理, 寻址方式, EA, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_03_02.pptx
related:
  - 寻址方式总览
  - 01_有效地址EA计算套路
---

# 例题：寻址方式识别与 EA 计算综合

> [!abstract] 题型定位
> Addressing mode identification + effective address calculation，指令系统高频基础题。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| S | 33 | EA计算 | 指令系统必刷 |

---

## 1. 题目

Assume:

- Base register $Rb = 1000$
- Index register $Ri = 50$
- Displacement $d = 200$

Calculate the effective address for base addressing and base-plus-offset addressing.

---

## 2. 解法

Base addressing:

$$
EA=Rb=1000
$$

Base-plus-offset:

$$
EA=Rb+d=1000+200=1200
$$

如果题目给 indexed addressing，则通常：

$$
EA=A+Ri
$$

---

## 3. 英文答题模板

> [!example] Answer Template
> In base addressing, the effective address is the content of the base register. In base-plus-offset addressing, the effective address is calculated by adding the displacement to the base register.

---

## 4. 关联套路

- [[01_有效地址EA计算套路]]
- [[寻址方式]]

