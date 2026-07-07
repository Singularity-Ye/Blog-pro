---
title: 外存与RAID概念速刷
tags: [计算机组成原理, 外部存储, RAID, SSD, 磁盘, 概念速刷]
created: 2026-06-30
status: active
english: External Memory and RAID Concept Sheet
aliases:
  - 外存与RAID_概念速刷
---

# 外存与RAID概念速刷

> [!abstract] 考点大纲
> 外存概念题重点是磁盘访问时间、RAID 冗余方式、SSD 读写特征。不要把 RAID 0 说成有容错，也不要把 access time 和 transfer time 混成一个东西。

	---

## 学术轨定义 / Academic Definition

**磁盘访问时间（Disk Access Time）** 通常由寻道时间、旋转延迟和传输时间组成。

**Standard English definition for exam:** **Disk access time** is the total time required to access data on a disk and typically includes seek time, rotational latency, and transfer time.

**RAID（Redundant Array of Independent Disks）** 通过条带化、镜像或奇偶校验把多个磁盘组织成一个更可靠或更高性能的存储系统。

**Standard English definition for exam:** **RAID** combines multiple independent disks into one storage system to improve performance, reliability, or both through striping, mirroring, or parity.

**SSD（Solid-State Drive）** 使用闪存存储数据，没有机械寻道和旋转延迟，但写入前通常需要擦除块。

**Standard English definition for exam:** **An SSD** stores data in flash memory and has no mechanical seek or rotational latency, but flash blocks usually must be erased before being rewritten.

---

## 判断题防坑 / True or False Pitfalls

> [!warning] 外存与 RAID 判断题防坑
> 1. **RAID 0 provides redundancy and fault tolerance.**
>    - **Answer:** **False**. RAID 0 only uses striping and has no redundancy.
> 2. **RAID 1 improves reliability by mirroring data.**
>    - **Answer:** **True**. Each disk has a duplicate copy.
> 3. **RAID 5 stores parity on a single dedicated parity disk.**
>    - **Answer:** **False**. RAID 5 distributes parity across disks; RAID 4 uses a dedicated parity disk.
> 4. **SSDs have no seek time or rotational latency.**
>    - **Answer:** **True**. SSDs have no moving mechanical parts.
> 5. **Disk access time is only the data transfer time.**
>    - **Answer:** **False**. It also includes seek time and rotational latency.

---

## 核心概念对比

### 1. 磁盘时间组成

| Component | English Meaning | 中文 |
|---|---|---|
| Seek time | time to move the head to the target track | 寻道时间 |
| Rotational latency | time waiting for the sector to rotate under the head | 旋转延迟 |
| Transfer time | time to read or write data after positioning | 传输时间 |

### 2. RAID 级别

| RAID Level | Core Idea | Redundancy |
|---|---|---|
| RAID 0 | striping | no |
| RAID 1 | mirroring | yes, 1:1 copy |
| RAID 3 | byte-level striping with dedicated parity | one parity disk |
| RAID 4 | block-level striping with dedicated parity | one parity disk |
| RAID 5 | block-level striping with distributed parity | distributed parity |
| RAID 6 | distributed dual parity | tolerates two disk failures |

### 3. HDD vs SSD

| Feature | HDD | SSD |
|---|---|---|
| Mechanism | magnetic disk with moving head | flash memory |
| Seek latency | exists | no mechanical seek |
| Rotational latency | exists | none |
| Write feature | overwrite possible | erase-before-write at block level |

---

## 双语考点速记 / Bilingual Exam Notes

| English exam sentence | 中文点拨 | 易错词 |
|---|---|---|
| Disk access time includes seek time, rotational latency, and transfer time. | 磁盘访问时间不是只有传输时间，还包括寻道和旋转延迟。 | includes |
| RAID 0 uses striping but provides no redundancy. | RAID 0 只有条带化，没有冗余。 | no redundancy |
| RAID 5 uses distributed parity. | RAID 5 是分布式奇偶校验。 | distributed parity |
| SSDs have no mechanical seek time or rotational latency. | SSD 没有机械寻道和旋转延迟。 | no mechanical |
---

## 术语表 / Glossary

| Abbrev. | English | 中文 |
|---|---|---|
| RAID | Redundant Array of Independent Disks | 独立磁盘冗余阵列 |
| SSD | Solid-State Drive | 固态硬盘 |
| HDD | Hard Disk Drive | 机械硬盘 |
| MTBF | Mean Time Between Failures | 平均故障间隔时间 |
| ECC | Error-Correcting Code | 错误纠正码 |

---

## 关联考点

- [[00_外部存储RAID与SSD_学习路线图]]
- [[02_磁盘与SSD简答套路]]

