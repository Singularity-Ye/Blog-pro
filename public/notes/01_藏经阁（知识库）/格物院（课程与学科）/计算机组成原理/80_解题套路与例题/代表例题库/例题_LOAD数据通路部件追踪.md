---
exam_priority: S
exam_rank: 35
title: 例题_LOAD数据通路部件追踪
tags: [计算机组成原理, LOAD, 数据通路, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_04_02.pptx
related:
  - 数据通路
  - 02_LOAD指令数据通路套路
---

# 例题：LOAD 数据通路部件追踪

> [!abstract] 题型定位
> 描述 LOAD 指令执行时数据经过哪些 CPU 部件，适合英文简答。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| S | 35 | LOAD数据通路 | CPU主线必刷 |

---

## 1. 题目

Describe all components that data passes through during execution of `LOAD R1, [1000]`.

---

## 2. 解法

Fetch instruction:

```text
PC -> MAR
Memory -> MDR -> IR
PC + 1 -> PC
```

Execute LOAD:

```text
IR address field -> MAR
Memory[MAR] -> MDR
MDR -> R1
```

---

## 3. 英文答题模板

> [!example] Answer Template
> During the fetch cycle, the PC is transferred to MAR, the instruction is read from memory into MDR and then loaded into IR. During execution, the address field of the instruction is sent to MAR, the operand is read from memory into MDR, and the data is finally written into R1.

---

## 4. 关联套路

- [[02_LOAD指令数据通路套路]]
- [[数据通路]]
