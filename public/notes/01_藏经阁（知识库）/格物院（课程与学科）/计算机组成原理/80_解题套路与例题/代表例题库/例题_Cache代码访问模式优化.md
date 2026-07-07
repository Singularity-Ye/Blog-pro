---
exam_priority: B
exam_rank: 46
title: 例题_Cache代码访问模式优化
tags: [计算机组成原理, Cache, 局部性, 代码优化, PPT原题]
type: example
created: 2026-07-01
status: active
source:
  - Week_07_02.pptx
related:
  - 局部性原理
  - Cache写策略
---

# 例题：Cache 代码访问模式优化

> [!abstract] 题型定位
> 分析读写交织和读写分离两段代码的 Cache 行为，说明 write-back / write-through 与 spatial locality 的影响。

---

## 0. 考试重点

| 优先级 | 排名 | 来源 | 说明 |
|---|---:|---|---|
| B | 46 | Week_07_02 Homework 3 | Cache 性能分析补充题 |

---

## 1. 题目

Analyze the cache performance of the following two code patterns:

```c
// Code 1
for (int i = 0; i < N; i++) {
    sum += data[i];
    data[i] = sum * 2;
}

// Code 2
for (int i = 0; i < N; i++) {
    sum += data[i];
}
for (int i = 0; i < N; i++) {
    data[i] = sum * 2;
}
```

---

## 2. 分析

| 代码 | Cache 行为 | 说明 |
|---|---|---|
| Code 1 | 每次读后立即写同一位置 | 同一 cache block 被反复使用，write-back 下较好 |
| Code 2 | 先纯读，再纯写 | 两个循环都具有顺序访问的空间局部性 |

结论：

- 顺序访问数组一般具有良好的 spatial locality。
- write-through 会让每次写都访问主存，写流量大。
- write-back 只在替换 dirty block 时写回，通常更适合写密集场景。

---

## 3. 英文答题模板

> [!example] Answer Template
> Both code patterns access the array sequentially, so they exhibit good spatial locality. In Code 1, each element is read and then written immediately, which benefits from keeping the block in cache. With a write-back policy, repeated writes can be absorbed by the cache and written back only when the dirty block is replaced. With write-through, every write generates memory traffic, which may reduce performance.

---

## 4. 易错点

> [!warning] 易错陷阱
> 这题不是让你判断谁绝对更快，而是让你说明访问模式、写策略和局部性之间的关系。

---

## 5. 关联套路

- [[局部性原理]]
- [[Cache写策略]]
- [[例题_行优先与列优先局部性分析]]
