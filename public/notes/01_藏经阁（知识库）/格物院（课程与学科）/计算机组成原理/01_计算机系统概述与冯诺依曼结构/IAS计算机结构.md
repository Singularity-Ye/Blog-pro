---
title: IAS计算机结构
tags: [计算机组成原理, IAS, 冯诺依曼, 寄存器]
created: 2026-06-27
status: active
english: IAS Computer Structure
aliases:
  - IAS Computer
  - IAS Structure
source:
  - Week_01_02.pptx
---

# IAS计算机结构

> [!abstract] 考点大纲
> IAS 是冯诺依曼结构的经典样机。重点掌握它的寄存器角色、40-bit 数据字、20-bit 指令格式，以及为什么同一个 word 中可以放左右两条指令。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **IAS 计算机** 是早期存储程序计算机模型。其主存按 40 bit 字组织；一个 40 bit 字既可以作为数值数据，也可以作为包含两条 20 bit 指令的指令字。每条 20 bit 指令由 8 bit 操作码和 12 bit 地址码组成。
>
> **Standard English definition for exam:** The IAS computer is an early stored-program computer model whose memory is organized as 40-bit words. A 40-bit word can store either a data value or two 20-bit instructions, and each instruction consists of an 8-bit opcode and a 12-bit address field.

---

## 2. 结构图

![Week_01_02_IAS计算机结构图.png](/notes/attachments/01_%E8%97%8F%E7%BB%8F%E9%98%81%EF%BC%88%E7%9F%A5%E8%AF%86%E5%BA%93%EF%BC%89/%E6%A0%BC%E7%89%A9%E9%99%A2%EF%BC%88%E8%AF%BE%E7%A8%8B%E4%B8%8E%E5%AD%A6%E7%A7%91%EF%BC%89/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BB%84%E6%88%90%E5%8E%9F%E7%90%86/01_%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%B3%BB%E7%BB%9F%E6%A6%82%E8%BF%B0%E4%B8%8E%E5%86%AF%E8%AF%BA%E4%BE%9D%E6%9B%BC%E7%BB%93%E6%9E%84/assets/Week_01_02_IAS%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BB%93%E6%9E%84%E5%9B%BE.png)

这张图要抓住三条线：

- 主存与 CPU 之间通过地址和数据交换。
- 运算器区域包含 `AC`、`MQ`、`MBR` 和 ALU。
- 控制器区域包含 `PC`、`MAR`、`IR`、`IBR` 和控制电路。

---

## 3. 关键寄存器

| Register | English | 作用 |
|---|---|---|
| PC | Program Counter | 下一地址 |
| MAR | Memory Address Register | 主存地址 |
| MBR | Memory Buffer Register | 主存数据 |
| IR | Instruction Register | 当前指令 |
| IBR | Instruction Buffer Register | 右半指令 |
| AC/MQ | Accumulator / Multiplier-Quotient | 运算相关 |

---

## 4. IAS 字格式

![Week_01_02_IAS数据字与指令字格式.png](/notes/attachments/01_%E8%97%8F%E7%BB%8F%E9%98%81%EF%BC%88%E7%9F%A5%E8%AF%86%E5%BA%93%EF%BC%89/%E6%A0%BC%E7%89%A9%E9%99%A2%EF%BC%88%E8%AF%BE%E7%A8%8B%E4%B8%8E%E5%AD%A6%E7%A7%91%EF%BC%89/%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%BB%84%E6%88%90%E5%8E%9F%E7%90%86/01_%E8%AE%A1%E7%AE%97%E6%9C%BA%E7%B3%BB%E7%BB%9F%E6%A6%82%E8%BF%B0%E4%B8%8E%E5%86%AF%E8%AF%BA%E4%BE%9D%E6%9B%BC%E7%BB%93%E6%9E%84/assets/Week_01_02_IAS%E6%95%B0%E6%8D%AE%E5%AD%97%E4%B8%8E%E6%8C%87%E4%BB%A4%E5%AD%97%E6%A0%BC%E5%BC%8F.png)

> [!example] 经典演练：指令字拆分 / Instruction Word Format
> 一个 IAS instruction word 共 40 bit：
>
> ```text
> Left instruction  = opcode(8) + address(12)
> Right instruction = opcode(8) + address(12)
> ```
>
> **English answer template:** In the IAS computer, one 40-bit instruction word contains two 20-bit instructions. Each instruction is divided into an 8-bit opcode field and a 12-bit address field.

---

## 5. 直觉轨解释

> [!tip] 直觉轨秘籍
> IAS 的 40 bit 指令字像一张对折工单：左半边写一条任务，右半边写下一条任务。CPU 先把左半边放进 `IR` 执行，再把右半边暂存在 `IBR`，避免重新去货架取同一张工单。

---

## 6. 易错点

> [!warning] 易错陷阱
> `MAR` 和 `MBR/MDR` 不要混：`MAR` 保存地址，像“货架编号”；`MBR/MDR` 保存数据，像“从货架拿出来的东西”。`IBR` 也不是普通数据寄存器，它服务于 IAS 的左右半指令机制。

---

## 7. 术语表 / Glossary

| Abbrev. | English | 中文 |
|---|---|---|
| IAS | Institute for Advanced Study | IAS 计算机 |
| AC | Accumulator | 累加器 |
| MQ | Multiplier-Quotient Register | 乘商寄存器 |
| MBR | Memory Buffer Register | 存储器缓冲寄存器 |
| IBR | Instruction Buffer Register | 指令缓冲寄存器 |
| IR | Instruction Register | 指令寄存器 |
| MAR | Memory Address Register | 存储器地址寄存器 |

---

## 8. 关联考点

- [[冯诺依曼结构]]
- [[关键寄存器速记]]
- [[指令周期与机器周期]]
- [[机器指令与指令格式]]
