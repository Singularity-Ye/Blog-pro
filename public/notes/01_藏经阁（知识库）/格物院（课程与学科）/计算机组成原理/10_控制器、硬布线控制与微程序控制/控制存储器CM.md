---
title: 控制存储器CM
tags: [计算机组成原理, 控制存储器, 微程序控制]
created: 2026-06-27
status: active
english: Control Memory
aliases:
  - Control Memory
  - Control Store
source:
  - Week_12_01.pptx
---

# 控制存储器CM

> [!abstract] 考点大纲
> Control Memory 存放 microprograms。它不是主存，而是控制器内部用于产生控制信号的专用存储器。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **控制存储器（Control Memory, CM）** 是微程序控制器中用于存储微指令和微程序的专用存储器。
>
> **Standard English definition for exam:** Control memory is a special memory in a microprogrammed control unit that stores microinstructions and microprograms.

---

## 2. 容量计算

若控制存储器有 $2^m$ 条微指令，每条微指令宽度为 $w$ bits，则容量为：

$$
2^m \times w\ bits
$$

---

## 3. 易错点

> [!warning] 易错陷阱
> CM 存的是微指令，不是普通机器指令；CAR 指向的是下一条微指令地址，不是 PC 中的主存地址。

---

## 4. 关联考点

- [[微程序控制器]]
- [[微指令与微程序]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** Control memory stores microinstructions used by the microprogrammed control unit.  
> **中文：** 控存存放微程序控制器使用的微指令。

> [!warning] True/False Pitfall
> **English trap:** Control memory is not ordinary main memory.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| CM | Control Memory | 控制存储器 |
| ROM | Read-Only Memory | 只读存储器 |
| Microcode | Microcode | 微代码 |

