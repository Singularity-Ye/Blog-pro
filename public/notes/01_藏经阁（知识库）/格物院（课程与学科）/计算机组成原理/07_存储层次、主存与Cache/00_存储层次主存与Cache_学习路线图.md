---
title: 存储层次、主存与Cache学习路线图
tags: [计算机组成原理, 存储层次, Cache, 学习路线图]
created: 2026-06-27
status: active
english: Memory Hierarchy, Main Memory and Cache Roadmap
source:
  - Week_06_01.pptx
  - Week_06_02.pptx
  - Week_07_01.pptx
  - Week_07_02.pptx
  - Week_08_01.pptx
---

# 存储层次、主存与 Cache 学习路线图

> [!abstract] 考点大纲
> 本章主线是：CPU 速度远快于主存，所以系统用 locality 与 memory hierarchy 把“平均访存时间”压低。考试最常考 Cache address partitioning、mapping、replacement policy、write policy 与 AMAT。

---

## 1. 学习顺序

```mermaid
flowchart TD
  A["存储层次结构"] --> B["局部性原理"]
  B --> C["Cache基本原理"]
  C --> D["Cache地址划分"]
  D --> E["直接映射Cache"]
  D --> F["全相联Cache"]
  D --> G["组相联Cache"]
  E --> H["Cache替换算法"]
  F --> H
  G --> H
  H --> I["Cache写策略"]
  I --> J["AMAT平均访存时间"]
```

---

## 2. PPT 对应关系

| PPT | 核心内容 | 对应笔记 |
|---|---|---|
| Week_06_01 | Memory hierarchy, locality, SRAM/DRAM, AMAT 入门 | [[存储层次结构]]、[[局部性原理]] |
| Week_06_02 | Cache terms, block/line, address partitioning, CPI stalls | [[Cache基本原理]]、[[Cache地址划分]] |
| Week_07_01 | Direct/fully/set associative mapping | [[直接映射Cache]]、[[全相联Cache]]、[[组相联Cache]] |
| Week_07_02 | Replacement and write policies | [[Cache替换算法]]、[[Cache写策略]] |
| Week_08_01 | Single-level and multi-level AMAT | [[AMAT平均访存时间]] |

---

## 3. 题型入口

- [[00_Chapter7_存储层次与Cache_题型总览]]
- [[01_Cache地址划分套路]]
- [[02_Cache映射命中判断套路]]
- [[03_替换算法命中率计算套路]]
- [[04_AMAT平均访存时间计算套路]]
- [[05_Cache写策略简答套路]]

---

## 4. 本章最重要英文句

> [!important] Exam Sentence
> Cache memory exploits temporal locality and spatial locality to reduce the average memory access time between the CPU and main memory.

---

## 5. 易错边界

> [!warning] 易错陷阱
> Cache 题不要混淆 **block offset**、**index/set index** 和 **tag**。Offset 由 block size 决定，index/set index 由 cache lines 或 sets 决定，剩下的地址位才是 tag。
