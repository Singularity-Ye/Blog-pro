---
exam_priority: B
exam_rank: 50
title: 例题_IO模块寄存器接口设计
tags: [计算机组成原理, IO模块, 寄存器接口, PPT原题]
type: example
created: 2026-07-01
status: active
source:
  - Week_09_01.pptx
related:
  - IO模块
  - 总线系统
---

# 例题：I/O 模块寄存器接口设计

> [!abstract] 题型定位
> 给定 data/status/control register 要求，画出 I/O module register interface，并说明 CPU 如何检测状态和读写数据。

---

## 0. 考试重点

| 优先级 | 排名 | 来源 | 说明 |
|---|---:|---|---|
| B | 50 | Week_09_01 Homework 2 | I/O 模块设计型简答 |

---

## 1. 题目

Design a simple I/O module register interface:

- 32-bit address space
- Data register: 8 bits
- Status register: 32 bits
  - bit 0: READY
  - bit 1: BUSY
  - bit 2: ERROR
  - bit 3: DONE
- Control register: 32 bits
  - bit 0: READ
  - bit 1: WRITE
  - bit 2: RESET

Questions:

1. Draw the register structure.
2. Explain how the CPU reads device data.
3. Explain how the CPU detects an error.

---

## 2. 结构图

```mermaid
flowchart TD
  CPU["CPU"] --> BUS["System Bus"]
  BUS --> IO["I/O Module"]
  IO --> DATA["Data Register: 8 bits"]
  IO --> STATUS["Status Register: READY/BUSY/ERROR/DONE"]
  IO --> CTRL["Control Register: READ/WRITE/RESET"]
  IO --> DEV["Peripheral Device"]
```

---

## 3. 答题要点

| 操作 | 步骤 |
|---|---|
| 读设备数据 | CPU 检查 READY；若 READY=1，设置 READ；从 Data Register 读取 8-bit data |
| 写设备数据 | CPU 等待 BUSY=0；写 Data Register；设置 WRITE |
| 检测错误 | CPU 读取 Status Register；若 ERROR bit = 1，执行错误处理 |
| 重置设备 | CPU 设置 Control Register 的 RESET bit |

---

## 4. 英文答题模板

> [!example] Answer Template
> The I/O module contains a data register for transferring data, a status register for reporting READY, BUSY, ERROR, and DONE conditions, and a control register for issuing READ, WRITE, and RESET commands. To read data, the CPU first checks the READY bit in the status register. If the device is ready, the CPU issues a READ command and then reads the byte from the data register. If the ERROR bit is set, the CPU branches to an error-handling routine.

---

## 5. 易错点

> [!warning] 易错陷阱
> Data register、status register、control register 的方向不同：data 传数据，status 给 CPU 看状态，control 由 CPU 下命令。

---

## 6. 关联套路

- [[IO模块]]
- [[总线系统]]
- [[IO与DMA_概念速刷]]
