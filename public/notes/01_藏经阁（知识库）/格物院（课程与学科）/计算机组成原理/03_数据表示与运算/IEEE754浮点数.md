---
title: IEEE754浮点数
tags: [计算机组成原理, 浮点数, IEEE754]
created: 2026-06-27
status: active
english: IEEE 754 Floating-Point Representation
aliases:
  - IEEE 754
  - Floating-Point Representation
  - Single-Precision Floating-Point
source:
  - Week_03_01.pptx
---

# IEEE754浮点数

> [!abstract] 考点大纲
> 本节是浮点表示核心。考试重点是 32-bit single precision 的字段划分、偏置阶码、规格化表示，以及十进制数转 IEEE 754 十六进制。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **IEEE 754 浮点数** 用符号位、阶码字段和尾数字段表示实数。规格化单精度浮点数由 1 bit 符号位、8 bit 阶码和 23 bit 尾数字段组成，阶码偏置值为 127。
>
> **Standard English definition for exam:** IEEE 754 floating-point representation encodes real numbers using a sign bit, an exponent field, and a fraction field. In single precision, a 32-bit floating-point number consists of 1 sign bit, 8 exponent bits, and 23 fraction bits, with a bias of 127.

---

## 2. 单精度字段

```text
S | Exponent | Fraction
1 |    8     |    23
```

规格化数值：

$$
(-1)^S \times 1.F \times 2^{E-127}
$$

---

## 3. 直觉轨解释

> [!tip] 直觉轨秘籍
> 浮点数像科学计数法的二进制版：符号位决定正负，阶码决定小数点往哪儿飘，尾数保存有效数字。

---

## 4. 经典演练：-12.75 转单精度

> [!example] Example: Convert -12.75 to IEEE 754 Single Precision
> **Step 1:** Sign bit: negative, so $S=1$。  
> **Step 2:** Convert magnitude: $12.75 = 1100.11_2$。  
> **Step 3:** Normalize: $1100.11_2 = 1.10011_2 \times 2^3$。  
> **Step 4:** Exponent: $E = 3 + 127 = 130 = 10000010_2$。  
> **Step 5:** Fraction: `10011000000000000000000`。  
> **Result:** `1 10000010 10011000000000000000000 = 0xC14C0000`。
>
> **English answer template:** First convert the absolute value to binary, then normalize it into the form $1.F \times 2^e$. The biased exponent is obtained by adding the bias 127 to the exponent. Finally, combine the sign bit, exponent field, and fraction field.

---

## 5. 整数 vs 浮点数

| 维度 | Integer | Floating-Point |
|---|---|---|
| 精度 | 精确 | 有舍入 |
| 范围 | 较小 | 很大 |
| 特殊值 | 无 | NaN/Infinity |

---

## 6. 易错点

> [!warning] 易错陷阱
> 浮点数不是“更精确的整数”。它牺牲精度换取更大范围。`0.1 + 0.2 != 0.3` 的根源是许多十进制小数在二进制中无限循环，无法精确表示。

---

## 7. 术语表 / Glossary

| English | 中文 | 说明 |
|---|---|---|
| IEEE 754 | IEEE 754 标准 | 浮点标准 |
| Floating-Point | 浮点数 | 科学计数表示 |
| Single Precision | 单精度 | 32-bit |
| Double Precision | 双精度 | 64-bit |
| Sign Bit | 符号位 | 正负号 |
| Exponent | 阶码 | 指数部分 |
| Fraction/Mantissa | 尾数 | 有效数字 |
| Bias | 偏置值 | 单精度 127 |
| NaN | Not a Number | 非数 |
| Infinity | 无穷大 | 溢出/除零结果 |

---

## 8. 关联考点

- [[二进制与十六进制]]
- [[原码反码补码]]
- [[补码加减法与溢出判断]]
