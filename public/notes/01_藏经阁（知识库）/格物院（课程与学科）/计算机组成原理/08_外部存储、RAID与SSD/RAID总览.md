---
title: RAID总览
tags: [计算机组成原理, RAID, 外部存储]
created: 2026-06-27
status: active
english: RAID Overview
aliases:
  - RAID
  - Redundant Array of Independent Disks
source:
  - Week_08_02.pptx
---

# RAID总览

> [!abstract] 考点大纲
> RAID 的三个关键词是 striping、redundancy、logical view。它把多个物理磁盘组合成一个逻辑磁盘，以提高性能或可靠性。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **RAID（Redundant Array of Independent Disks）** 是把多个独立磁盘组合成一个逻辑存储系统，通过条带化和冗余提高性能、容量或可靠性的技术。
>
> **Standard English definition for exam:** RAID is a storage technique that combines multiple independent physical disks into one logical drive to improve performance, capacity or reliability through striping and redundancy.

---

## 2. 三个特征

| Feature | Meaning |
|---|---|
| Striping | distribute data across disks to improve performance |
| Redundancy | store extra information to tolerate failures |
| Logical View | OS sees one logical drive |

---

## 3. 英文答题句

> [!example] English Answer Template
> RAID improves storage performance by striping data across multiple disks and improves reliability by storing redundant information such as mirrored copies or parity.

---

## 4. 关联考点

- [[RAID0]]
- [[RAID1]]
- [[RAID5与RAID6]]
- [[03_RAID可靠性与性能简答套路]]
