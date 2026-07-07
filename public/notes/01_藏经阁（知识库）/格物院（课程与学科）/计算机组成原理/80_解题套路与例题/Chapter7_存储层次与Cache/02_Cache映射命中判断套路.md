---
title: Cache映射命中判断套路
tags: [计算机组成原理, Cache, 映射, 命中判断, 解题套路]
type: recipe
created: 2026-06-28
status: active
english: Cache Mapping and Hit Decision Recipe
related_concepts:
  - 直接映射Cache
  - 组相联Cache
---

# Cache映射命中判断套路

> [!abstract] 题型定位
> 给定地址、Cache 当前内容或访问序列，判断访问某地址时 hit or miss。

---

## 1. 菜谱步骤

1. 按 [[Cache地址划分]] 拆出 tag、index/set index、offset。
2. Direct-mapped：用 index 选唯一行。
3. Set-associative：用 set index 选一个 set。
4. Fully associative：检查所有有效行。
5. valid bit = 1 且 tag 匹配，则 hit；否则 miss。

---

## 2. 英文答题模板

> [!example] Answer Template
> The index field selects the candidate cache line or set. Since the valid bit is set and the stored tag matches the address tag, this access is a cache hit.

Miss 版：

> The access is a cache miss because either the valid bit is not set or the stored tag does not match the tag field of the address.

---

## 3. 易错点

> [!warning] 易错陷阱
> Offset 不参与“是不是这个块”的判断，它只负责块内取哪一个 byte/word。命中判断看 valid bit 和 tag。

---

## 4. 关联考点

- [[Cache基本原理]]
- [[直接映射Cache]]
- [[全相联Cache]]
- [[组相联Cache]]
