---
title: RAID5与RAID6
tags: [计算机组成原理, RAID, RAID5, RAID6, 校验]
created: 2026-06-27
status: active
english: RAID 5 and RAID 6
aliases:
  - RAID 5
  - RAID 6
  - Parity
source:
  - Week_08_02.pptx
---

# RAID5与RAID6

> [!abstract] 考点大纲
> RAID 5/6 的核心是 distributed parity。RAID 5 可容忍一块盘故障，RAID 6 可容忍两块盘故障。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **RAID 5** 使用分布式奇偶校验在多个磁盘之间分散数据和校验信息，可容忍一块磁盘故障；**RAID 6** 使用双重校验，可容忍两块磁盘故障。
>
> **Standard English definition for exam:** RAID 5 distributes data and parity information across disks and can tolerate one disk failure. RAID 6 uses double parity and can tolerate two disk failures.

---

## 2. 对比表

| Level | Fault Tolerance | Cost |
|---|---|---|
| RAID 5 | one disk failure | parity overhead of one disk |
| RAID 6 | two disk failures | parity overhead of two disks |

---

## 3. 英文答题句

> [!example] English Answer Template
> RAID 5 improves reliability by storing distributed parity, so data can be reconstructed when one disk fails. RAID 6 extends this idea with double parity to tolerate two disk failures.

---

## 4. 关联考点

- [[RAID总览]]
- [[01_RAID级别对比套路]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** RAID 5 uses distributed parity, while RAID 6 uses dual distributed parity.  
> **中文：** RAID5 分布式奇偶校验；RAID6 双重分布式奇偶校验。

> [!warning] True/False Pitfall
> **English trap:** RAID 5 does not use a single dedicated parity disk.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| Parity | Parity | 奇偶校验 |
| RAID 5 | Distributed Parity | 分布式校验 |
| RAID 6 | Dual Parity | 双校验 |

