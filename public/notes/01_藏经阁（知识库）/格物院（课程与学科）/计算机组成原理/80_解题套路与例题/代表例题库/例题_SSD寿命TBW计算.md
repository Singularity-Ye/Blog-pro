---
exam_priority: B
exam_rank: 57
title: 例题_SSD寿命TBW计算
tags: [计算机组成原理, SSD, TBW, 外存, PPT原题]
type: example
created: 2026-07-01
status: active
source:
  - Week_08_02.pptx
related:
  - 外存与RAID_概念速刷
---

# 例题：SSD 寿命与 TBW 计算

> [!abstract] 题型定位
> 根据 SSD capacity、P/E cycles 和 daily writes 估算 total bytes written 与可用年限。

---

## 0. 考试重点

| 优先级 | 排名 | 来源 | 说明 |
|---|---:|---|---|
| B | 57 | Week_08_02 Homework | 外存补充计算题 |

---

## 1. 题目

A TLC SSD has:

- Capacity: 500GB
- Endurance: 3000 P/E cycles
- Daily writes: 50GB/day

Questions:

1. What is the total write volume (TBW)?
2. How many years will it last at 50GB/day?

---

## 2. 解法

TBW：

$$
500GB \times 3000 = 1{,}500{,}000GB = 1500TB
$$

每天写入：

$$
50GB/day = 18{,}250GB/year \approx 18.25TB/year
$$

寿命：

$$
\frac{1500TB}{18.25TB/year} \approx 82.2 years
$$

---

## 3. 英文答题模板

> [!example] Answer Template
> Total bytes written can be estimated by multiplying the SSD capacity by the number of P/E cycles. At 50GB written per day, the annual write volume is about 18.25TB, so the estimated lifetime is about 82 years.

---

## 4. 易错点

> [!warning] 易错陷阱
> `P/E cycles` 是每个存储单元可擦写次数，不是每天写入次数。TBW 估算时先用容量乘 P/E cycles。

---

## 5. 关联套路

- [[外存与RAID_概念速刷]]
