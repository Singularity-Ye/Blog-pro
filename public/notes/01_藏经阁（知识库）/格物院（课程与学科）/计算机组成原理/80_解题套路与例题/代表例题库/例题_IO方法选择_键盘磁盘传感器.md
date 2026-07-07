---
exam_priority: A
exam_rank: 61
title: 例题_IO方法选择_键盘磁盘传感器
tags: [计算机组成原理, IO, DMA, 中断, 程序查询, PPT原题]
type: example
created: 2026-07-01
status: active
source:
  - Week_09_02.pptx
related:
  - IO与DMA_概念速刷
---

# 例题：I/O 方法选择（键盘、磁盘、传感器）

> [!abstract] 题型定位
> 给定设备场景，选择 programmed I/O、interrupt-driven I/O 或 DMA，并解释原因。

---

## 0. 考试重点

| 优先级 | 排名 | 来源 | 说明 |
|---|---:|---|---|
| A | 61 | Week_09_02 Exercise | I/O 方法选择题，适合选择/简答 |

---

## 1. 题目

Select the most appropriate I/O method for each scenario:

1. Keyboard character input
2. Disk writing a 1GB log file
3. Embedded system reading a 1-byte temperature sensor

---

## 2. 解法

| Scenario | Best Method | Reason |
|---|---|---|
| Keyboard input | Interrupt-driven I/O | 数据量小、事件不连续，用户按键时再响应 |
| Disk writing 1GB file | DMA | 数据块大，CPU 不应逐字节搬运 |
| 1-byte temperature sensor | Programmed I/O or Interrupt | 数据很小；若周期固定可 polling，若异步事件可 interrupt |

---

## 3. 英文答题模板

> [!example] Answer Template
> Interrupt-driven I/O is suitable for low-speed asynchronous events such as keyboard input. DMA is suitable for large block transfers such as disk I/O because it greatly reduces CPU involvement. Programmed I/O is acceptable for simple low-speed devices when busy waiting does not waste significant CPU time.

---

## 4. 易错点

> [!warning] 易错陷阱
> DMA 不一定适合“小而零散”的 I/O。DMA 的优势来自大块传输；如果只有 1 byte，初始化 DMA 的成本可能超过收益。

---

## 5. 关联套路

- [[IO与DMA_概念速刷]]
- [[例题_DMA传输4MB_CPU时间比较]]
- [[例题_DMA与中断方式CPU时间比较]]
