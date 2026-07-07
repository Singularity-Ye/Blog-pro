---
exam_priority: A
exam_rank: 41
title: 例题_LOAD_ADD_STORE指令周期跟踪
tags: [计算机组成原理, 指令周期, LOAD, ADD, STORE, PPT原题]
type: example
created: 2026-07-01
status: active
source:
  - Week_02_02.pptx
related:
  - 指令周期与机器周期
  - 取指周期
  - 执行周期
---

# 例题：LOAD / ADD / STORE 指令周期跟踪

> [!abstract] 题型定位
> 给定一段简单程序和初始 PC / Memory 值，追踪 LOAD、ADD、STORE 执行后 AC、PC、Memory 的变化。

---

## 0. 考试重点

| 优先级 | 排名 | 来源 | 说明 |
|---|---:|---|---|
| A | 41 | Week_02_02 Exercise | 指令周期基础综合题，适合补齐 PPT 原题 |

---

## 1. 题目

Program:

```text
Address 100: LOAD 200
Address 101: ADD 201
Address 102: STORE 202
```

Given:

- Initial `PC = 100`
- `Memory[200] = 50`
- `Memory[201] = 30`

Questions:

1. After executing the first instruction, what are `AC` and `PC`?
2. After executing all instructions, what is `Memory[202]`?
3. What is the final `PC`?

---

## 2. 解法

| 阶段 | 指令 | 结果 |
|---|---|---|
| 初始 | `PC = 100` | 下一条取 `LOAD 200` |
| 执行 1 | `LOAD 200` | `AC = Memory[200] = 50`, `PC = 101` |
| 执行 2 | `ADD 201` | `AC = 50 + Memory[201] = 80`, `PC = 102` |
| 执行 3 | `STORE 202` | `Memory[202] = AC = 80`, `PC = 103` |

---

## 3. 英文答题模板

> [!example] Answer Template
> After executing `LOAD 200`, the accumulator contains the value read from memory address 200, so `AC = 50`, and the program counter is incremented to 101. After `ADD 201`, the accumulator becomes `50 + 30 = 80`. Finally, `STORE 202` writes the accumulator value to memory address 202, so `Memory[202] = 80`, and the final `PC = 103`.

---

## 4. 易错点

> [!warning] 易错陷阱
> `PC` 指向下一条将要执行的指令；执行三条顺序指令后，PC 从 100 递增到 103。

---

## 5. 关联套路

- [[指令周期与机器周期]]
- [[取指周期]]
- [[执行周期]]
- [[例题_简单程序指令周期跟踪]]
