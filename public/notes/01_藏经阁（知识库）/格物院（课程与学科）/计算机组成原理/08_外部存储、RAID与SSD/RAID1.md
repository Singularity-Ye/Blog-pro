---
title: RAID1
tags: [计算机组成原理, RAID, RAID1, 镜像]
created: 2026-06-27
status: active
english: RAID 1
aliases:
  - RAID 1
  - Mirroring
source:
  - Week_08_02.pptx
---

# RAID1

> [!abstract] 考点大纲
> RAID 1 使用 mirroring，把同一份数据写到两个或多个磁盘上。可靠性高，但容量利用率低。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **RAID 1** 是通过磁盘镜像保存相同数据副本的 RAID 级别，用容量换取更高的数据可靠性。
>
> **Standard English definition for exam:** RAID 1 uses mirroring to store identical copies of data on multiple disks, improving reliability at the cost of storage capacity.

---

## 2. 优缺点

| Advantage | Disadvantage |
|---|---|
| high reliability, fast reads possible | about 50% usable capacity |

---

## 3. 关联考点

- [[RAID总览]]
- [[RAID5与RAID6]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** RAID 1 uses mirroring to improve reliability.  
> **中文：** RAID1 用镜像复制提高可靠性。

> [!warning] True/False Pitfall
> **English trap:** RAID 1 requires duplicate storage capacity.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| Mirror | Mirroring | 镜像 |
| Redundancy | Redundancy | 冗余 |
| RAID 1 | RAID Level 1 | RAID 1 |

