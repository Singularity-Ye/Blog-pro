---
title: ALU总览
tags: [计算机组成原理, ALU, 运算器, 数据通路]
created: 2026-06-27
status: active
english: Arithmetic Logic Unit Overview
aliases:
  - ALU
  - Arithmetic Logic Unit
source:
  - Week_10_01.pptx
---

# ALU总览

> [!abstract] 考点大纲
> ALU 是 CPU 中执行算术、逻辑和移位操作的核心部件。考试常问 ALU 的输入输出、内部组成、标志位含义，以及它与数据通路/控制信号的关系。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **算术逻辑单元（Arithmetic Logic Unit, ALU）** 是处理器中执行算术运算、逻辑运算和移位操作的组合逻辑部件。它接收操作数和操作码/控制信号，输出运算结果和状态标志位。
>
> **Standard English definition for exam:** An Arithmetic Logic Unit, or ALU, is a combinational logic component in the processor that performs arithmetic operations, logical operations, and shift operations on input operands, producing a result and status flags.

---

## 2. ALU 输入输出

| 方向 | English | 内容 |
|---|---|---|
| 输入 | Inputs | Operand A/B |
| 输入 | Operation Code | 选择操作 |
| 输出 | Result | 运算结果 |
| 输出 | Flags | 状态标志 |

---

## 3. 内部组成

```mermaid
flowchart TD
    A["Operand A"] --> AU["Arithmetic Unit"]
    B["Operand B"] --> AU
    A --> LU["Logic Unit"]
    B --> LU
    A --> SH["Shifter"]
    OP["Operation Code"] --> MUX["Multiplexer"]
    AU --> MUX
    LU --> MUX
    SH --> MUX
    MUX --> R["Result"]
    MUX --> F["Flag Register"]
```

---

## 4. 常见标志位

| Flag | English | 含义 |
|---|---|---|
| CF | Carry Flag | 进位/借位 |
| ZF | Zero Flag | 结果为零 |
| SF | Sign Flag | 符号位 |
| OF | Overflow Flag | 补码溢出 |

---

## 5. 直觉轨解释

> [!tip] 直觉轨秘籍
> ALU 像 CPU 里的多功能加工台：同一对原料 A/B 送进来，控制信号决定它是做加法、减法、与或非，还是左移右移。Multiplexer 像出货口，只把本次选中的加工结果送出去。

---

## 6. 经典演练

> [!example] Exam Answer Template
> The ALU receives two operands and an operation code. According to the operation code, it selects the corresponding functional unit, such as the adder, logic unit, or shifter, and outputs the result together with status flags.

---

## 7. 易错点

> [!warning] 易错陷阱
> ALU 本身负责“算”，但何时读寄存器、何时写回、选择哪种操作，通常由控制器产生的控制信号决定。不要把 ALU 和控制器混成一个部件。

---

## 8. 术语表 / Glossary

| Abbrev. | English | 中文 |
|---|---|---|
| ALU | Arithmetic Logic Unit | 算术逻辑单元 |
| CF | Carry Flag | 进位标志 |
| ZF | Zero Flag | 零标志 |
| SF | Sign Flag | 符号标志 |
| OF | Overflow Flag | 溢出标志 |
| MUX | Multiplexer | 多路选择器 |

---

## 9. 关联考点

- [[加法器设计]]
- [[补码加减法与溢出判断]]
- [[数据通路]]
- [[控制信号]]
