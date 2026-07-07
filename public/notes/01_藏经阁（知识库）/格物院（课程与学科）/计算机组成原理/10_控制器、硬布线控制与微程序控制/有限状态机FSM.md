---
title: 有限状态机FSM
tags: [计算机组成原理, 控制器, FSM, 多周期CPU]
created: 2026-06-27
status: active
english: Finite State Machine
aliases:
  - FSM
  - Finite State Machine
source:
  - Week_11_01.pptx
  - Week_11_02.pptx
---

# 有限状态机FSM

> [!abstract] 考点大纲
> Multi-cycle CPU 需要 FSM 管理 Fetch、Decode、Execute、Memory、Writeback 等状态转换。考试常要求写 LOAD 指令状态序列。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **有限状态机（Finite State Machine, FSM）** 是用有限个状态和状态转移规则描述控制器时序行为的模型。
>
> **Standard English definition for exam:** A finite state machine is a control model consisting of a finite set of states and transition rules, used to manage the sequence of operations in a multi-cycle processor.

---

## 2. FSM 要素

| Element | Meaning |
|---|---|
| State set | Fetch, Decode, Execute, Memory, Writeback |
| Initial state | usually Fetch |
| Transition conditions | instruction type, flags, completion |
| Outputs | control signals in each state |

---

## 3. LOAD 状态序列

```mermaid
flowchart LR
  S0["Fetch"] --> S1["Decode"]
  S1 --> S2["Execute: calculate address"]
  S2 --> S3["Memory: read data"]
  S3 --> S4["Writeback"]
```

---

## 4. 关联考点

- [[控制器总览]]
- [[03_LOAD指令FSM套路]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** A finite state machine represents control as a set of states and transitions.  
> **中文：** FSM 用状态和状态转移描述控制过程。

> [!warning] True/False Pitfall
> **English trap:** A state transition depends on inputs such as opcode, flags, and clock timing.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| FSM | Finite State Machine | 有限状态机 |
| State | State | 状态 |
| Transition | State Transition | 状态转移 |

