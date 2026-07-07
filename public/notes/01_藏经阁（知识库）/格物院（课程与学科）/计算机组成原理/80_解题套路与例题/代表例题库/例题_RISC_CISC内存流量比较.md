---
exam_priority: A
exam_rank: 29
title: 例题_RISC_CISC内存流量比较
tags: [计算机组成原理, RISC, CISC, 内存流量, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_12_02.pptx
related:
  - RISC与CISC对比
  - 02_RISC性能比较计算套路
---

# 例题：RISC/CISC 内存流量比较

> [!abstract] 题型定位
> 比较 memory-to-memory architecture 与 load/store architecture 的 memory traffic。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| A | 29 | RISC/CISC计算 | 高价值补充 |

---

## 1. 题目

Compare memory traffic for executing `A = B + C`.

CISC memory-to-memory instruction:

- instruction: 8 bytes
- operands B, C, A: 16 bytes each

RISC register-to-register sequence:

- `LOAD B`: 4-byte instruction + 4-byte address
- `LOAD C`: 4-byte instruction + 4-byte address
- `ADD`: 4-byte instruction
- `STORE A`: 4-byte instruction + 4-byte address

---

## 2. 解法

CISC:

$$
8+16\times3=56\ bytes
$$

RISC:

Instruction bytes:

$$
4\times4=16\ bytes
$$

Address/data bytes as given:

$$
4\times4=16\ bytes
$$

Total:

$$
16+16=32\ bytes
$$

RISC uses less memory traffic in this example.

---

## 3. 英文答题模板

> [!example] Answer Template
> Although the RISC version uses more instructions, each instruction is simple and fixed-length. In this example, the RISC load/store sequence generates 32 bytes of memory traffic, while the CISC memory-to-memory instruction generates 56 bytes.

---

## 4. 关联套路

- [[02_RISC性能比较计算套路]]
- [[RISC与CISC对比]]
