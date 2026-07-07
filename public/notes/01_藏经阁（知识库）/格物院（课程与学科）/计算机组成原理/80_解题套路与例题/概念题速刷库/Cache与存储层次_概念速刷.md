---
title: Cache与存储层次概念速刷
tags: [计算机组成原理, Cache, 存储层次, 概念速刷]
created: 2026-06-30
status: active
english: Cache and Memory Hierarchy Concept Sheet
aliases:
  - Cache与存储层次_概念速刷
---

# Cache与存储层次概念速刷

> [!abstract] 考点大纲
> 存储体系是概念与计算题的集中地。重点掌握：局部性原理（时间和空间）、Cache 映射方式（直接、全相联、组相联）的对比、写策略以及多级 Cache 系统。

---

## 学术轨定义 / Academic Definition

**局部性原理（Principle of Locality）** 指程序在执行时呈现出所访问的指令或数据集中在较小内存区域的特征，包含时间局部性和空间局部性。
*   **Standard English definition for exam:** **Temporal locality** states that if a memory location is referenced, it will tend to be referenced again soon. **Spatial locality** states that if a memory location is referenced, nearby memory locations will tend to be referenced soon.

**Cache 存储器（Cache Memory）** 是一种体积小、速度极快、介于 CPU 和主存之间的半导体存储器，用于缓解 CPU 与主存之间的速度鸿沟。
*   **Standard English definition for exam:** **Cache memory** is a small, fast memory that acts as a buffer between the CPU and main memory, storing recently accessed instructions and data to reduce the average memory access time (AMAT).

**写策略（Write Policies）** 决定了向 Cache 写入数据时如何同步更新主存：
*   **Write-through (写直达)**：更新 Cache 的同时立即写入主存。
*   **Write-back (写回)**：只更新 Cache，当数据块被替换时才写回主存，由脏位 (Dirty Bit) 跟踪。
*   **Standard English definition for exam:** **Write-through** updates both cache and main memory simultaneously on a write hit. **Write-back** updates only the cache block and defers the main memory update until the block is replaced, using a **dirty bit** to identify modified blocks.

---

## 图解速记 / Mermaid Maps

### 1. Write-through vs Write-back

```mermaid
flowchart TD
  A["CPU writes data"] --> B{"Which write policy?"}
  B -->|"Write-through"| C["Update Cache and Main Memory together"]
  C --> D["Main Memory is always up to date"]
  C --> E["More write traffic"]
  B -->|"Write-back"| F["Update Cache only"]
  F --> G["Set Dirty Bit = 1"]
  G --> H{"Cache block replaced?"}
  H -->|"No"| I["Keep the modified block in Cache"]
  H -->|"Yes"| J{"Dirty Bit = 1?"}
  J -->|"Yes"| K["Write the block back to Main Memory"]
  J -->|"No"| L["Discard the clean block directly"]
  K --> M["Load the new block"]
  L --> M
```

### 2. Cache Mapping At A Glance

```mermaid
flowchart TD
  A["Cache Mapping"] --> B["Direct-mapped"]
  A --> C["N-way Set Associative"]
  A --> D["Fully Associative"]
  B --> B1["Many sets"]
  B --> B2["Each set has 1 way"]
  B --> B3["A memory block has only one possible line"]
  C --> C1["Many sets"]
  C --> C2["Each set has N ways"]
  C --> C3["Choose set first, then compare tags within the set"]
  D --> D1["Only one logical set"]
  D --> D2["The set contains all cache lines"]
  D --> D3["A memory block can go anywhere"]
```

### 3. 4-way Set Associative Lookup

```mermaid
flowchart TD
  A["Memory Address"] --> B["Tag"]
  A --> C["Set Index"]
  A --> D["Block Offset"]
  C --> S["Selected Set"]
  S --> W0["Way 0"]
  S --> W1["Way 1"]
  S --> W2["Way 2"]
  S --> W3["Way 3"]
  B --> T{"Compare Tag in all ways"}
  W0 --> T
  W1 --> T
  W2 --> T
  W3 --> T
  T -->|"Match"| H["Cache Hit"]
  T -->|"No match"| M["Cache Miss"]
```

> [!tip] 一句话
> 4-way 不是 4 个 set，而是每个 set 里面有 4 个 way。

---

## 判断题防坑 / True or False Pitfalls

> [!warning] 存储层次易错判断题防坑
> 1. **A write-through cache requires a dirty bit for each block to track modifications.**
>    * **Answer:** **False**. Write-through updates main memory immediately, so data is always consistent; only **write-back** cache requires a dirty bit.
> 2. **Increasing the cache block size always decreases the cache miss rate.**
>    * **Answer:** **False**. Too large a block size increases conflict and capacity misses due to block pollution, and increases the miss penalty.
> 3. **Fully associative cache mapping suffers from higher conflict misses than direct mapping cache under the same capacity.**
>    * **Answer:** **False**. Fully associative mapping has **zero** conflict misses because any main memory block can be placed in any cache slot.
> 4. **Virtual memory page faults are resolved entirely by the processor hardware without operating system intervention.**
>    * **Answer:** **False**. A page fault triggers an interrupt, which must be resolved by the Operating System's page fault handler to fetch the page from disk.

---

## 核心概念对比

### 1. 三种映射方式对比

| 映射方式 | 冲突缺失 | 硬件成本 |
|---|---|---|
| 直接映射 | 极高 | 极低 |
| 全相联 | 无 | 极高 |
| 组相联 | 中等 | 中等 |

### 2. 写缺失分配策略对比

| 写不命中策略 | 是否调入块 | 配合写策略 |
|---|---|---|
| 写分配 | 是 | 写回 |
| 非写分配 | 否 | 写直达 |

---

## 双语考点速记 / Bilingual Exam Notes

| English exam sentence | 中文点拨 | 易错词 |
|---|---|---|
| A cache exploits temporal and spatial locality to reduce average memory access time. | Cache 靠时间局部性和空间局部性减少平均访存时间。 | locality, AMAT |
| Write-through updates main memory immediately, while write-back delays the memory update until replacement. | 写直达马上写主存；写回先只改 Cache，替换时再写回。 | immediately, replacement |
| A dirty bit is needed for write-back caches, not for write-through caches. | 脏位服务于“改了但还没写回”的块，所以属于写回策略。 | dirty bit |
| Fully associative mapping has no index field and eliminates conflict misses. | 全相联没有普通 index，任意主存块可放任意 cache line。 | index, conflict miss |
---

## 术语表 / Glossary

| Abbrev. | English | 中文 |
|---|---|---|
| AMAT | Average Memory Access Time | 平均内存访问时间 |
| LRU | Least Recently Used | 最近最少使用 |
| FIFO | First-In First-Out | 先进先出 |
| LFU | Least Frequently Used | 最不经常使用 |
| TLB | Translation Lookaside Buffer | 旁路转换缓冲 / 快表 |
| MRU | Most Recently Used | 最近最多使用 |

---

## 关联考点

- [[Cache基本原理]]
- [[Cache地址划分]]
- [[Cache写策略]]
- [[Cache替换算法]]
