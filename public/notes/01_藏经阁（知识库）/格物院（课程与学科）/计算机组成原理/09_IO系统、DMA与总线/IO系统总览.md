---
title: IO系统总览
tags: [计算机组成原理, IO系统, 外设]
created: 2026-06-27
status: active
english: I/O System Overview
aliases:
  - I/O System
  - Input Output System
source:
  - Week_09_01.pptx
---

# I/O系统总览

> [!abstract] 考点大纲
> I/O system 负责连接 CPU/memory 和外部世界。它的难点来自外设速度差异大、数据格式不同、控制时序复杂。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **I/O 系统（Input/Output System）** 是连接 CPU、主存与外部设备的硬件和控制机制，使计算机能够接收输入、产生输出并与外部存储或网络设备交换数据。
>
> **Standard English definition for exam:** The I/O system is the hardware and control mechanism that connects the CPU and main memory to external devices, enabling input, output and data transfer with storage, communication and peripheral devices.

---

## 2. 外设分类

| Type | Examples | 特点 |
|---|---|---|
| Human-computer interaction | keyboard, mouse, display | 低速/交互 |
| Storage devices | HDD, SSD, USB drive | 块访问 |
| Communication devices | network card, modem | 包传输 |
| Multimedia devices | sound card, graphics card | 大量数据 |

---

## 3. 设计挑战

- Large speed differences.
- Different data formats.
- Different signal types.
- Need buffering, status reporting, control and timing.

---

## 4. 关联考点

- [[IO模块]]
- [[程序查询方式]]
- [[中断驱动IO]]
- [[DMA]]
