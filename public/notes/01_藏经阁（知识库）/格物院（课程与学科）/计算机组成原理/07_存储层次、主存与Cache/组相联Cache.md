---
title: 组相联Cache
tags: [计算机组成原理, Cache, 组相联]
created: 2026-06-27
status: active
english: Set-Associative Cache
aliases:
  - Set Associative Mapping
source:
  - Week_07_01.pptx
---

# 组相联Cache

> [!abstract] 考点大纲
> Set-associative cache 是直接映射和全相联之间的折中：主存块先映射到一个 set，再放入该 set 内任意一行。

---

## 1. 学术轨定义 / Academic Definition

> [!important] 学术轨定义 / Academic Definition
> **组相联 Cache（Set-Associative Cache）** 是一种 Cache 映射方式，其中 Cache 被分为若干组，每个主存块只能映射到一个组，但可以放入该组内任意一行。
>
> **Standard English definition for exam:** A set-associative cache divides the cache into sets. Each memory block maps to one specific set and can be placed in any line within that set.

---

## 2. 地址格式

| Tag | Set Index | Block Offset |
|---|---|---|
| 组内 tag 比较 | 选择一个 set | 块内定位 |

---

## 3. 关键公式

若 Cache 总行数为 $L$，相联度为 $N$-way，则：

$$
\text{Number of sets}=\frac{L}{N}
$$

Set index bits:

$$
s=\log_2(\text{Number of sets})
$$

---

## 4. 直觉轨解释

> [!tip] 直觉轨秘籍
> 组相联像分区自由座。先按 set index 进指定教室，再在教室里任意找座位。比固定座位灵活，比全校乱找便宜。

---

## 5. 英文答题句

> [!example] English Answer Template
> In an N-way set-associative cache, the set index selects one set, and the block may be placed in any of the N lines within that set. The tag is then compared with the tags of all valid lines in the selected set.

---

## 6. 关联考点

- [[Cache地址划分]]
- [[直接映射Cache]]
- [[全相联Cache]]
- [[Cache替换算法]]

---

## 双语补强 / Bilingual Exam Patch

> [!important] English exam sentence + 中文点拨
> **English:** In a set-associative cache, a block maps to one set and can be placed in any way within that set.  
> **中文：** 组相联先选 set，再在 set 里的多个 way 中选择位置。

> [!warning] True/False Pitfall
> **English trap:** 4-way set associative means four ways per set, not four sets.  
> **中文点拨：** 注意题干中的 `always`、`only`、`not`、`same`、`immediately` 这类绝对词和边界词。

### Mini Glossary

| Abbrev./Term | English | 中文 |
|---|---|---|
| Set | Cache Set | 缓存组 |
| Way | Cache Way | 路 |
| N-way | N-way Set Associative | N 路组相联 |

