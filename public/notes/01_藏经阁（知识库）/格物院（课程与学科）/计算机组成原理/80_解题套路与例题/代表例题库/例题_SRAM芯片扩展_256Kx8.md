---
exam_priority: A
exam_rank: 54
title: 例题_SRAM芯片扩展_256Kx8
tags: [计算机组成原理, 主存, SRAM, 存储器扩展, PPT原题]
type: example
created: 2026-07-01
status: active
source:
  - Week_07_01.pptx
related:
  - SRAM与DRAM
  - 主存储器
---

# 例题：用 64K x 4 SRAM 设计 256K x 8 存储器

> [!abstract] 题型定位
> 存储器芯片扩展题：同时考察字扩展（capacity expansion）和位扩展（word-width expansion）。

---

## 0. 考试重点

| 优先级 | 排名 | 来源 | 说明 |
|---|---:|---|---|
| A | 54 | Week_07_01 Homework | 主存设计题，PPT 原题补卡 |

---

## 1. 题目

Design a `256K x 8-bit` SRAM memory using `64K x 4-bit` SRAM chips.

Questions:

1. How many chips are required?
2. How should address and data lines be connected?

---

## 2. 解法

容量方向：

$$
\frac{256K}{64K}=4
$$

位宽方向：

$$
\frac{8}{4}=2
$$

总芯片数：

$$
4 \times 2 = 8
$$

连接方式：

| 部分 | 连接 |
|---|---|
| Address lines | `A0-A15` connect to all chips |
| Chip select | `A16-A17` go into a 2-to-4 decoder |
| Data lines | 每组 2 片芯片组成 8-bit 数据宽度 |

---

## 3. 英文答题模板

> [!example] Answer Template
> The target memory has four times the word capacity and twice the word width of one SRAM chip. Therefore, 4 groups are required for capacity expansion, and each group needs 2 chips for width expansion. The total number of chips is 4 x 2 = 8.

---

## 4. 易错点

> [!warning] 易错陷阱
> 这题同时有“字扩展”和“位扩展”。只算 `256K / 64K = 4` 会漏掉位宽扩展；只算 `8 / 4 = 2` 会漏掉容量扩展。

---

## 5. 关联套路

- [[例题_SRAM与DRAM对比]]
- [[例题_SRAM与DRAM对比]]

