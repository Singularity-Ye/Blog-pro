---
title: 中断驱动IO
tags: [计算机组成原理, IO, 中断]
created: 2026-06-27
status: active
english: Interrupt-Driven I/O
aliases:
  - Interrupt-Driven I/O
  - Interrupt Service Routine
  - ISR
source:
  - Week_09_01.pptx
---

# 中断驱动IO

> [!abstract] 考点大纲
> Interrupt-driven I/O 让 CPU 发出 I/O 命令后继续做别的事，设备完成后用 interrupt request 通知 CPU。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **中断驱动 I/O（Interrupt-Driven I/O）** 是设备在准备好或完成操作时向 CPU 发出中断请求，CPU 暂停当前程序并执行中断服务程序完成 I/O 处理的方式。
>
> **Standard English definition for exam:** Interrupt-driven I/O is an I/O method in which a device interrupts the CPU when it is ready or when an operation is complete, and the CPU executes an interrupt service routine to handle the event.

---

## 2. 基本流程

```mermaid
flowchart TD
  A["CPU issues I/O command"] --> B["CPU executes other work"]
  B --> C["Device sends interrupt request"]
  C --> D["CPU saves context"]
  D --> E["Execute ISR"]
  E --> F["Restore context and return"]
```

---

## 3. 与 Polling 对比

| Aspect | Polling | Interrupt-driven |
|---|---|---|
| CPU utilization | low | higher |
| Hardware | simple | needs interrupt support |
| Best for | slow/simple devices | asynchronous small events |

---

## 4. 关联考点

- [[程序查询方式]]
- [[三种IO方式比较]]
- [[中断周期]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** Interrupt-driven I/O lets the CPU do other work until the device becomes ready.  
> **中文：** 中断 I/O 让 CPU 不必一直轮询，设备准备好再打断 CPU。

> [!warning] True/False Pitfall
> **English trap:** Interrupt-driven I/O still requires CPU execution of the interrupt service routine.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| IRQ | Interrupt Request | 中断请求 |
| ISR | Interrupt Service Routine | 中断服务程序 |
| Vector | Interrupt Vector | 中断向量 |

