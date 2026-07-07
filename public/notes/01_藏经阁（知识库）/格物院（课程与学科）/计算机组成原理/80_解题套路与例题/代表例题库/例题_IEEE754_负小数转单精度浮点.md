---
exam_priority: S
exam_rank: 1
title: 例题_IEEE754_负小数转单精度浮点
tags: [计算机组成原理, IEEE754, 浮点数, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_03_01.pptx
related:
  - IEEE754浮点数
  - 03_IEEE754单精度转换套路
---

# 例题：IEEE754 负小数转单精度浮点

> [!abstract] 题型定位
> 十进制小数转 IEEE 754 single-precision，考察 sign、biased exponent、mantissa 三段。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| S | 1 | 浮点转换 | 计算步骤固定，英文课常考 |

---

## 1. 题目

Convert decimal number `-12.75` to 32-bit IEEE 754 floating-point format, and write the hexadecimal result.

---

## 2. 解法

Sign bit:

$$
S=1
$$

Decimal to binary:

$$
12.75=1100.11_2
$$

Normalize:

$$
1100.11_2 = 1.10011_2 \times 2^3
$$

Biased exponent:

$$
E=3+127=130=10000010_2
$$

Mantissa:

$$
M=10011000000000000000000
$$

Combine:

```text
1 10000010 10011000000000000000000
= 1100 0001 0100 1100 0000 0000 0000 0000
= 0xC14C0000
```

---

## 3. 英文答题模板

> [!example] Answer Template
> The number is negative, so the sign bit is 1. The binary form of 12.75 is 1100.11, which is normalized as 1.10011 times 2 to the power of 3. Therefore, the biased exponent is 3 plus 127, which is 130. The final IEEE 754 single-precision representation is 0xC14C0000.

---

## 4. 关联套路

- [[03_IEEE754单精度转换套路]]
- [[IEEE754浮点数]]
