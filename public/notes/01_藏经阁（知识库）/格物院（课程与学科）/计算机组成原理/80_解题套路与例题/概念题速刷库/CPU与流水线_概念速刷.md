---
title: CPU与流水线概念速刷
tags: [计算机组成原理, CPU, 流水线, 冒险, 概念速刷]
created: 2026-06-30
status: active
english: CPU and Pipelining Concept Sheet
aliases:
  - CPU与流水线_概念速刷
---

# CPU与流水线概念速刷

> [!abstract] 考点大纲
> CPU 与流水线是考试分值大户。重点掌握：流水线的基本概念与吞吐量计算、三种流水线冒险（结构、数据、控制）的产生原因与解决方法，以及分支预测。

---

## 学术轨定义 / Academic Definition

**流水线（Pipelining）** 是一种将指令执行过程分解为多个独立子步骤，并让多条指令在不同步骤并行执行以提高吞吐量的硬件技术。
*   **Standard English definition for exam:** **Pipelining** is an implementation technique where multiple instructions are overlapped in execution, dividing the instruction processing into multiple stages to increase instruction throughput.
*   **中文卷面理解：** 流水线的核心不是让“某一条指令本身更快完成”，而是让多条指令像工厂流水线一样重叠执行，从而提高单位时间完成的指令数。

**流水线冒险（Pipeline Hazard）** 指由于某些限制导致流水线在下一个时钟周期无法执行下一条指令，从而造成流水线暂停（Stall）或气泡（Bubble）。
*   **Standard English definition for exam:** A **pipeline hazard** is a situation in pipelining where the next instruction cannot execute in the following clock cycle, potentially leading to processor stalls, classified into structural, data, and control hazards.
*   **中文卷面理解：** hazard 就是“流水线本来想继续往前推，但资源、数据或分支结果还没准备好”，于是只能 stall 或插入 bubble。

### Throughput vs Latency

| Concept | English answer | 中文理解 |
|---|---|---|
| Throughput | Pipelining improves instruction throughput. | 吞吐量是单位时间完成多少条指令，流水线主要提高它。 |
| Latency | Pipelining does not necessarily reduce the latency of a single instruction. | latency 是单条指令从开始到结束的完整时间，流水线不保证它变短，甚至可能因锁存开销略增。 |

> [!warning] 高频判断句
> **Pipelining improves throughput, but it does not necessarily reduce the latency of a single instruction.**  
> 中文：流水线提高吞吐量，但不一定降低单条指令的完整执行时间。

**三种冒险定义**：
1. **Structural Hazard (结构冒险)**：多条指令试图在同一周期使用同一物理硬件资源。
2. **Data Hazard (数据冒险)**：指令在流水线中重叠执行，其所需的数据依赖于前面尚未执行完毕的指令结果（如 RAW 依赖）。
3. **Control Hazard (控制冒险)**：流水线在分支或跳转指令尚未决定好下一条要执行的指令地址前，就已经取出了新的指令。

---

## 图解速记 / Mermaid Maps

### 1. Pipeline Hazard Classification

```mermaid
flowchart TD
  A["Pipeline Hazard"] --> B["Structural Hazard"]
  A --> C["Data Hazard"]
  A --> D["Control Hazard"]
  B --> B1["Two instructions need the same hardware resource"]
  B --> B2["Solution: duplicate resource or stall"]
  C --> C1["RAW: true dependency"]
  C --> C2["WAR: antidependency"]
  C --> C3["WAW: output dependency"]
  C --> C4["Solution: forwarding, stall, register renaming"]
  D --> D1["Branch or jump changes next PC"]
  D --> D2["Solutions: prediction, prefetch, loop buffer, delayed branch"]
```

### 2. RAW vs WAR vs WAW

```mermaid
flowchart LR
  A["Dependency"] --> B["RAW"]
  A --> C["WAR"]
  A --> D["WAW"]
  B --> B1["Read After Write"]
  B --> B2["Later instruction reads a value produced earlier"]
  B --> B3["True dependency"]
  C --> C1["Write After Read"]
  C --> C2["Later instruction writes before earlier read"]
  C --> C3["False name dependency"]
  D --> D1["Write After Write"]
  D --> D2["Writes finish in wrong order"]
  D --> D3["Output dependency"]
```

> [!tip] 一句话
> 简单 in-order pipeline 最常见的是 RAW；WAR/WAW 主要在 out-of-order execution 中变危险。

### 3. Load-use Hazard 是 RAW 的特殊情况

> [!important] 双语理解
> **English:** A load-use hazard is a special case of RAW hazard: a load instruction writes a register, and the immediately following instruction reads that register before the loaded data is available.
>
> **中文：** Load-use hazard 不是 RAW 的另一种分类，而是 RAW 的经典特殊场景：前一条 `load` 指令要把内存数据写入寄存器，后一条指令立刻读取该寄存器，但数据还没从 memory stage 准备好。
>
> **Exam sentence:** Forwarding can solve many RAW hazards, but a load-use hazard may still require a one-cycle stall because the loaded data is not available early enough.
>
> **中文点拨：** forwarding 很强，但不是万能。load 后面紧跟使用该寄存器的指令时，数据来得太晚，通常还要停 1 个周期。

---

## 判断题防坑 / True or False Pitfalls

> [!warning] CPU与流水线易错判断题防坑
> 1. **Pipelining reduces the execution latency of a single individual instruction.**
>    * **Answer:** **False**. Pipelining increases instruction **throughput** (number of instructions completed per unit time) but may slightly increase individual instruction latency due to pipeline register overhead and stalls.
> 2. **WAR (Write-After-Read) and WAW (Write-After-Write) hazards can occur in a simple, in-order 5-stage MIPS pipeline.**
>    * **Answer:** **False**. In a simple in-order pipeline, registers are always read in stage 2 (ID) and written in stage 5 (WB) in strict program order, preventing WAR and WAW hazards. They only occur in out-of-order execution processors.
> 3. **Data hazards caused by RAW dependencies can always be completely eliminated by using operand forwarding (bypassing).**
>    * **Answer:** **False**. A load-use data hazard (loading from memory followed immediately by an ALU operation on that data) cannot be resolved by forwarding alone and requires a 1-cycle stall.
> 4. **Branch delay slots are filled by the compiler with instructions that can be executed regardless of the branch outcome, in order to resolve control hazards.**
>    * **Answer:** **True**. The compiler finds an independent instruction to put in the branch delay slot, which is always executed unconditionally by the hardware.

---

## 核心概念对比

### 三种流水线冒险对比

| 冒险类型 | 核心起因 | 典型硬件解决方法 |
|---|---|---|
| 结构冒险 | 资源冲突 | 复制资源（如分离指令与数据存储器） |
| 数据冒险 | 数据未准备好 | 旁路技术 (Forwarding) / 插入气泡 (Stall) |
| 控制冒险 | 分支未决 | 分支预测 / 延迟分支 |

### 控制冒险解决方法速记

| English Method | 中文 | 一句话理解 |
|---|---|---|
| Multiple streams | 多指令流 | 同时沿顺序路径和分支目标路径取指，等分支结果出来后保留正确路径。 |
| Prefetch branch target | 预取分支目标 | 遇到分支时提前取目标地址处的指令，减少跳转后的等待。 |
| Loop buffer | 循环缓冲 | 保存最近循环中的指令，循环再次执行时减少重复取指。 |
| Branch prediction | 分支预测 | 猜测分支是否跳转，并提前沿预测路径执行。 |
| Delayed branch | 延迟分支 | 编译器把安全指令放进 branch delay slot，让分支后的空档不浪费。 |

> [!tip] 英文答题句
> Control hazards can be reduced by multiple streams, prefetching the branch target, using a loop buffer, branch prediction, or delayed branch.  
> 中文：控制冒险的核心是“分支目标没确定”，这些方法都是为了提前取对指令或把等待时间填掉。

---

## 双语考点速记 / Bilingual Exam Notes

| English exam sentence | 中文点拨 | 易错词 |
|---|---|---|
| Pipelining improves throughput rather than necessarily reducing single-instruction latency. | 流水线提高单位时间完成指令数，不保证单条指令更快。 | throughput, latency |
| A structural hazard occurs when two instructions need the same hardware resource at the same time. | 两条指令同周期抢同一个硬件资源，就是结构/资源冒险。 | same resource |
| RAW is a true dependency; WAR is an antidependency; WAW is an output dependency. | RAW 真相关，WAR 反相关，WAW 输出相关。 | true, anti, output |
| A load-use hazard is a special case of RAW hazard and may require a one-cycle stall. | load 后立刻使用加载结果，数据到得太晚，可能要停一拍。 | load-use |
---

## 术语表 / Glossary

| Abbrev. | English | 中文 |
|---|---|---|
| RAW | Read After Write | 写后读（真数据相关） |
| WAR | Write After Read | 读后写（反相关） |
| WAW | Write After Write | 写后写（输出相关） |
| IF | Instruction Fetch | 取指 |
| ID | Instruction Decode | 译码 |
| EX | Execute | 执行 |
| MEM | Memory Access | 访存 |
| WB | Write Back | 写回 |

---

## 关联考点

- [[流水线基本原理]]
- [[流水线性能分析]]
- [[数据冒险]]
- [[控制冒险]]
- [[分支预测]]
