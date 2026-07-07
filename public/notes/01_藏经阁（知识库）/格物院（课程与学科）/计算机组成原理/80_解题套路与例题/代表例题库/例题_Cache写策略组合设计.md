---
exam_priority: A
exam_rank: 45
title: 例题_Cache写策略组合设计
tags: [计算机组成原理, Cache, 写策略, 多核, PPT原题]
type: example
created: 2026-07-01
status: active
source:
  - Week_07_02.pptx
related:
  - Cache写策略
---

# 例题：Cache 写策略组合设计

> [!abstract] 题型定位
> 给定多核环境和一致性要求，选择 write-back / write-through、write allocate / no-write allocate，并说明理由。

---

## 0. 考试重点

| 优先级 | 排名 | 来源 | 说明 |
|---|---:|---|---|
| A | 45 | Week_07_02 Homework 2 | Cache 写策略简答题 |

---

## 1. 题目

Design a write policy combination scheme that meets the following requirements:

1. Suitable for a multi-core processor environment.
2. Consider cache coherence issues.
3. Explain the reasoning for your choices.

---

## 2. 参考答案

推荐组合：

```text
Write-back + Write allocate + Cache coherence protocol
```

理由：

| 选择 | 理由 |
|---|---|
| Write-back | 减少对主存/总线的写流量，适合多核共享总线环境 |
| Write allocate | 写 miss 时先把块调入 Cache，利用后续空间/时间局部性 |
| Coherence protocol | 多核中不同 Cache 可能保存同一块，需要 MESI 等协议保持一致性 |
| Write buffer | 可降低写延迟，避免 CPU 长时间等待写回 |

---

## 3. 英文答题模板

> [!example] Answer Template
> A suitable scheme is write-back with write allocate, together with a cache coherence protocol such as MESI. Write-back reduces memory and bus traffic by delaying writes to main memory until a dirty block is replaced. Write allocate exploits locality by loading the missed block into the cache before writing. In a multicore system, a coherence protocol is needed to keep multiple cache copies consistent.

---

## 4. 易错点

> [!warning] 易错陷阱
> 多核环境里不能只说 write-back。write-back 会带来一致性问题，所以必须补一句 coherence protocol。

---

## 5. 关联套路

- [[Cache写策略]]
- [[Cache与存储层次_概念速刷]]
- [[例题_Cache写策略选择]]
