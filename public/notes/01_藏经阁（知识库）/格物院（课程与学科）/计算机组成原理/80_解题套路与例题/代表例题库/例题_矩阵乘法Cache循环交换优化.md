---
exam_priority: B
exam_rank: 55
title: 例题_矩阵乘法Cache循环交换优化
tags: [计算机组成原理, Cache, 局部性, 矩阵乘法, PPT原题]
type: example
created: 2026-07-01
status: active
source:
  - Week_07_01.pptx
related:
  - 局部性原理
  - Cache与存储层次_概念速刷
---

# 例题：矩阵乘法 Cache 循环交换优化

> [!abstract] 题型定位
> 分析 matrix multiplication 中不同循环顺序对 spatial locality 的影响。

---

## 0. 考试重点

| 优先级 | 排名 | 来源 | 说明 |
|---|---:|---|---|
| B | 55 | Week_07_01 Homework | Cache 局部性分析补充题 |

---

## 1. 题目

Original code:

```c
for (i = 0; i < N; i++)
  for (j = 0; j < N; j++)
    for (k = 0; k < N; k++)
      C[i][j] += A[i][k] * B[k][j];
```

Suggest a loop transformation to improve cache locality.

---

## 2. 解法

可将 `j` 和 `k` 循环交换：

```c
for (i = 0; i < N; i++)
  for (k = 0; k < N; k++) {
    temp = A[i][k];
    for (j = 0; j < N; j++)
      C[i][j] += temp * B[k][j];
  }
```

原因：

- `A[i][k]` 被暂存为 `temp`，减少重复访问。
- `B[k][j]` 按行访问，空间局部性更好。
- `C[i][j]` 按行更新，也更符合 row-major storage。

---

## 3. 英文答题模板

> [!example] Answer Template
> By interchanging the inner loops, the program accesses `B[k][j]` and `C[i][j]` in row-major order. This improves spatial locality and reduces cache misses because consecutive memory locations are accessed more frequently.

---

## 4. 易错点

> [!warning] 易错陷阱
> 不要只说“换循环更快”。卷面要说明原因：row-major layout makes consecutive elements in the same row contiguous in memory。

---

## 5. 关联套路

- [[局部性原理]]
- [[例题_行优先与列优先局部性分析]]
- [[例题_Cache代码访问模式优化]]
