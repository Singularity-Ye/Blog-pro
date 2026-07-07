---
title: 外部存储RAID与SSD学习路线图
tags: [计算机组成原理, 外部存储, RAID, SSD, 学习路线图]
created: 2026-06-27
status: active
english: External Storage, RAID and SSD Roadmap
source:
  - Week_08_02.pptx
---

# 外部存储、RAID与SSD学习路线图

> [!abstract] 考点大纲
> 本章是存储系统补充章：外存关注 capacity、latency、throughput 和 reliability；RAID 用 striping/redundancy 提高性能与可靠性；SSD 用 flash memory 改善随机访问性能。

---

## 1. 学习路线

```mermaid
flowchart TD
  A["磁盘性能参数"] --> B["RAID总览"]
  B --> C["RAID0"]
  B --> D["RAID1"]
  B --> E["RAID5与RAID6"]
  A --> F["SSD存储技术"]
  F --> G["虚拟存储引入"]
```

---

## 2. PPT 对应关系

| PPT | 核心内容 | 对应笔记 |
|---|---|---|
| Week_08_02 | RAID overview, RAID levels, SSD, virtual memory intro | [[RAID总览]]、[[SSD存储技术]]、[[虚拟存储引入]] |

---

## 3. 题型入口

- [[00_Chapter8_外部存储RAID与SSD_题型总览]]
- [[01_RAID级别对比套路]]
- [[02_磁盘与SSD简答套路]]
- [[03_RAID可靠性与性能简答套路]]
