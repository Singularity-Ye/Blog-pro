---
title: RISC与超标量概念速刷
tags: [计算机组成原理, RISC, CISC, 超标量, 概念速刷]
created: 2026-06-30
status: active
english: RISC and Superscalar Concept Sheet
aliases:
  - RISC与超标量_概念速刷
---

# RISC与超标量概念速刷

> [!abstract] 考点大纲
> 这一块偏选择题：RISC/CISC 特征、register windows、superscalar vs superpipelined、RAW/WAR/WAW 的本质。

---

## 学术轨定义 / Academic Definition

**RISC（Reduced Instruction Set Computer）** 是强调简单指令、固定长度格式、load/store 结构和流水线优化的处理器设计思想。

**Standard English definition for exam:** **RISC** is a processor design approach that uses a small set of simple, fixed-length instructions, typically with load/store architecture and strong support for pipelining.

**CISC（Complex Instruction Set Computer）** 是提供复杂指令和多样寻址方式，以减少程序指令数为目标的处理器设计思想。

**Standard English definition for exam:** **CISC** is a processor design approach that provides complex instructions and rich addressing modes, often aiming to reduce the number of instructions required for a program.

**超标量处理器（Superscalar Processor）** 能在同一个时钟周期内发射多条独立指令到多条执行流水线。

**Standard English definition for exam:** **A superscalar processor** can issue multiple independent instructions in the same clock cycle to different execution units.

---

## 判断题防坑 / True or False Pitfalls

> [!warning] RISC 与超标量判断题防坑
> 1. **RISC means every program must execute fewer instructions than CISC.**
>    - **Answer:** **False**. RISC instructions are simpler, so a program may require more instructions, but each instruction is easier to pipeline.
> 2. **RISC processors usually rely heavily on complex memory-to-memory instructions.**
>    - **Answer:** **False**. RISC usually uses load/store architecture; arithmetic operations are register-to-register.
> 3. **Superscalar and superpipelined processors mean the same thing.**
>    - **Answer:** **False**. Superscalar issues multiple instructions per cycle; superpipelining divides the pipeline into more stages.
> 4. **WAR and WAW hazards are common in simple in-order pipelines.**
>    - **Answer:** **False**. They mainly appear with out-of-order issue or out-of-order completion.
> 5. **Register renaming can help eliminate WAR and WAW dependencies.**
>    - **Answer:** **True**. Renaming removes false name dependencies.

---

## 核心概念对比

### 1. RISC vs CISC

| Feature | RISC | CISC |
|---|---|---|
| Instruction set | small and simple | large and complex |
| Instruction length | often fixed | often variable |
| Memory access | load/store only | memory-to-memory may exist |
| Control unit | often hardwired | often microprogrammed |
| Pipeline | easier to optimize | harder due to variable complexity |

### 2. Superscalar vs Superpipelined

| Concept | Core Idea | Exam Keyword |
|---|---|---|
| Superscalar | multiple instructions issued per cycle | multiple pipelines |
| Superpipelined | more, shorter pipeline stages | higher clock rate |

### 3. Dependency Types

| Dependency | Pattern | Meaning |
|---|---|---|
| RAW | read after write | true dependency |
| WAR | write after read | antidependency |
| WAW | write after write | output dependency |

---

## 双语考点速记 / Bilingual Exam Notes

| English exam sentence | 中文点拨 | 易错词 |
|---|---|---|
| RISC uses a small set of simple instructions and usually follows a load/store design. | RISC 指令简单，访存通常只由 load/store 完成。 | load/store |
| CISC provides more complex instructions and richer addressing modes. | CISC 指令复杂，寻址方式更丰富。 | complex |
| Superscalar processors issue multiple instructions in the same clock cycle. | 超标量是一拍发射多条指令。 | multiple issue |
| Superpipelining divides the pipeline into more stages to increase clock rate. | 超流水是把流水线切得更细，提高时钟频率。 | more stages |
---

## 术语表 / Glossary

| Abbrev. | English | 中文 |
|---|---|---|
| RISC | Reduced Instruction Set Computer | 精简指令集计算机 |
| CISC | Complex Instruction Set Computer | 复杂指令集计算机 |
| RAW | Read After Write | 写后读 / 真相关 |
| WAR | Write After Read | 读后写 / 反相关 |
| WAW | Write After Write | 写后写 / 输出相关 |
| ILP | Instruction-Level Parallelism | 指令级并行 |

---

## 关联考点

- [[00_RISC_CISC与处理器设计思想_学习路线图]]
- [[01_RISC与CISC对比简答套路]]

