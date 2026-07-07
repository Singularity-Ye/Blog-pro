---
title: SSD存储技术
tags: [计算机组成原理, SSD, 外部存储, Flash]
created: 2026-06-27
status: active
english: SSD Storage Technology
aliases:
  - SSD
  - Solid-State Drive
  - Flash Memory
source:
  - Week_08_02.pptx
---

# SSD存储技术

> [!abstract] 考点大纲
> SSD 使用 flash memory，没有机械寻道，因此随机访问延迟远低于 HDD；但有擦写寿命、磨损均衡和写放大等问题。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **SSD（Solid-State Drive）** 是基于闪存的外部存储设备，通过电子方式读写数据，相比机械硬盘具有更低延迟和更高随机访问性能。
>
> **Standard English definition for exam:** An SSD is a flash-memory-based storage device that reads and writes data electronically, providing lower latency and better random access performance than mechanical hard disks.

---

## 2. SSD vs HDD

| Aspect | SSD | HDD |
|---|---|---|
| Mechanism | flash memory | rotating platter |
| Random access | fast | limited by seek/rotation |
| Noise/shock | better | mechanical |
| Limitation | write endurance, wear leveling | mechanical latency |

---

## 3. 关联考点

- [[磁盘性能参数]]
- [[02_磁盘与SSD简答套路]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** An SSD stores data in flash memory and has no mechanical seek time or rotational latency.  
> **中文：** SSD 用闪存，没有机械寻道和旋转延迟。

> [!warning] True/False Pitfall
> **English trap:** SSD writes often involve erase-before-write behavior.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| SSD | Solid-State Drive | 固态硬盘 |
| Flash | Flash Memory | 闪存 |
| Wear Leveling | Wear Leveling | 磨损均衡 |

