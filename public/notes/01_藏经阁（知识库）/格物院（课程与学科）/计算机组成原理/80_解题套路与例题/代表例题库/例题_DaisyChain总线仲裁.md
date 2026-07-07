---
exam_priority: B
exam_rank: 19
title: 例题_DaisyChain总线仲裁
tags: [计算机组成原理, 总线仲裁, DaisyChain, 代表例题]
type: example
created: 2026-06-28
status: active
source:
  - Week_09_02.pptx
related:
  - 总线仲裁
  - 05_总线仲裁简答套路
---

# 例题：Daisy Chain 总线仲裁

> [!abstract] 题型定位
> 判断 daisy-chain arbitration 中哪个设备获得 bus grant，并解释物理优先级。

---

## 0. 考试重点

| 优先级 | 排名 | 题型 | 说明 |
|---|---|---|---|
| B | 19 | 总线仲裁 | 简答概念题 |

---

## 1. 题目

Four devices A, B, C and D are connected in a daisy chain in that order from the arbiter. Devices B and D request the bus at the same time. Which device gets the bus grant and why?

---

## 2. 解法

Daisy chain 中 grant signal 按物理顺序传播：

```text
Arbiter -> A -> B -> C -> D
```

B 和 D 同时请求时，grant signal 先到 B。B 会截获授权，D 收不到授权。

所以 B 获得总线。

---

## 3. 英文答题模板

> [!example] Answer Template
> In daisy-chain arbitration, the bus grant signal propagates along the physical chain. Since B is closer to the arbiter than D, B receives and captures the grant first. Therefore, B obtains the bus.

---

## 4. 关联套路

- [[05_总线仲裁简答套路]]
- [[总线仲裁]]
