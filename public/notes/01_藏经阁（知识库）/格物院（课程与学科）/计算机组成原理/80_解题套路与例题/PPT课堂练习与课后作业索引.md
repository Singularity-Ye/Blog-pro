---
title: PPT课堂练习与课后作业索引
tags: [计算机组成原理, PPT练习, 课后作业, 题型索引]
type: problem-index
created: 2026-06-28
status: active
---

# PPT课堂练习与课后作业索引

> [!abstract] 定位
> 本页用于追踪 Week PPT 中出现过的 classroom exercises、homework、assignment 和 thought questions。当前策略是：**先录入题型与对应套路，不把每道 PPT 原题都拆成独立笔记**。后续若要刷题，可以从这里继续扩展为“代表例题库”。

---

## 1. 总体结论

| 项目 | 状态 |
|---|---|
| 核心考试题型 | 已在 [[00_计算机组成原理_题型总览]] 中全部建套路 |
| PPT 作业逐题独立卡片 | 尚未全部逐题拆卡 |
| PPT 题型来源索引 | 本页已建立；逐题文本审计见 [[PPT练习作业逐题审计]] |
| 第一批代表例题 | [[00_代表例题库总览]] 已建立 |
| Lab / TEC-2 / 课设 | 按考试边界不纳入当前主线 |

---

## 2. Week 对照表

| PPT | 练习/作业主题 | 已覆盖入口 | 状态 |
|---|---|---|---|
| Week_01_01 | 组成 vs 体系结构、四大功能、存储层次思考题 | [[计算机组成与计算机体系结构]]、[[计算机四大功能]] | 已覆盖为概念笔记 |
| Week_01_02 | Von Neumann、PC/MAR/MBR/IR 协同、stored program | [[冯诺依曼结构]]、[[关键寄存器速记]] | 已覆盖为概念笔记 |
| Week_02_01 | CPU time、CPI、Amdahl、response time/throughput | [[00_Chapter2_性能评价_题型总览]] | 已覆盖为套路 |
| Week_02_02 | 指令周期分析、Assignment 1 性能与 Amdahl | [[00_Chapter2_性能评价_题型总览]]、[[00_Chapter5_CPU结构与指令周期_题型总览]] | 已覆盖为套路 |
| Week_03_01 | IEEE754、补码转换、补码溢出、浮点误差 | [[00_Chapter3_数据表示与运算_题型总览]] | 已覆盖为套路 |
| Week_03_02 | 寻址方式识别、EA 计算、PC-relative、stack | [[00_Chapter4_指令系统与寻址方式_题型总览]] | 已覆盖为套路 |
| Week_04_01 | 指令字长、地址数、操作码扩展、x86 vs MIPS 格式 | [[00_Chapter4_指令系统与寻址方式_题型总览]] | 已覆盖为套路 |
| Week_04_02 | CPU 结构、寄存器分类、LOAD 数据通路、ADD 数据流 | [[00_Chapter5_CPU结构与指令周期_题型总览]] | 已覆盖为套路 |
| Week_05_01 | 指令周期四子周期、流水线周期数、STORE 微操作 | [[00_Chapter5_CPU结构与指令周期_题型总览]]、[[00_Chapter6_流水线与冒险_题型总览]] | 已覆盖为套路 |
| Week_05_02 | 三类 hazard、forwarding、branch prediction、pipeline CPI | [[00_Chapter6_流水线与冒险_题型总览]] | 已覆盖为套路 |
| Week_06_01 | Memory hierarchy、locality、SRAM/DRAM、AMAT | [[00_Chapter7_存储层次与Cache_题型总览]] | 已覆盖为套路 |
| Week_06_02 | Cache terms、address partition、CPI with memory stalls | [[00_Chapter7_存储层次与Cache_题型总览]] | 已覆盖为套路 |
| Week_07_01 | Direct/fully/set associative mapping、tag/index/offset | [[00_Chapter7_存储层次与Cache_题型总览]] | 已覆盖为套路 |
| Week_07_02 | FIFO/LRU、write-through/write-back、write allocate | [[00_Chapter7_存储层次与Cache_题型总览]] | 已覆盖为套路 |
| Week_08_01 | Multi-level AMAT、local/global miss rate | [[04_AMAT平均访存时间计算套路]] | 已覆盖为套路 |
| Week_08_02 | RAID、SSD、virtual memory introduction | [[00_Chapter8_外部存储RAID与SSD_题型总览]] | 本轮已补 |
| Week_09_01 | I/O module、polling、interrupt、I/O module design | [[00_Chapter9_IO系统DMA与总线_题型总览]] | 已覆盖为套路 |
| Week_09_02 | DMA、三种 I/O、bus bandwidth、daisy chain、PCIe | [[00_Chapter9_IO系统DMA与总线_题型总览]] | 已覆盖为套路 |
| Week_10_01 | ALU、RCA/CLA、Booth、restoring division | [[00_Chapter3_数据表示与运算_题型总览]] | 已覆盖核心；division 可后续加例题 |
| Week_10_02 | Digital logic、datapath、cache-miss execution time、control signals | [[00_Chapter5_CPU结构与指令周期_题型总览]]、[[00_Chapter10_控制器与微程序控制_题型总览]] | 已覆盖核心；数字逻辑可后续加例题 |
| Week_11_01 | Hardwired control、single vs multi-cycle、LOAD FSM | [[00_Chapter10_控制器与微程序控制_题型总览]] | 已覆盖为套路 |
| Week_11_02 | BNE control table、multi-cycle FSM、extended truth table | [[01_控制信号真值表套路]]、[[03_LOAD指令FSM套路]] | 已覆盖方法；BNE 可逐题展开 |
| Week_12_01 | Microinstruction field bits、control memory size | [[04_微指令格式位数字段计算套路]] | 已覆盖为套路 |
| Week_12_02 | RISC/CISC performance、register windows、graph coloring、ARM research | [[00_Chapter11_RISC_CISC与处理器设计_题型总览]] | 已覆盖核心；graph coloring/ARM 可后续加补充 |

---

## 3. 逐题审计入口\n\n- [[PPT练习作业逐题审计]]\n\n---\n\n## 4. 尚未逐题拆卡的 PPT 原题

这些题型已被套路覆盖；其中高价值题已先拆出第一批 [[00_代表例题库总览]]，其余可继续扩展：

| 来源 | 建议后续拆卡题 |
|---|---|
| Week_03_01 | 浮点 `-12.75 -> IEEE754`、补码作业全套 |
| Week_04_01 | 20-bit opcode extension design |
| Week_05_01 | 3-stage vs 5-stage pipeline comparison |
| Week_06_01 | row-major vs column-major locality |
| Week_07_02 | FIFO/LRU hit-rate trace |
| Week_09_02 | PCIe 3.0 x16 bandwidth、DMA CPU time saving |
| Week_10_02 | 3-input majority circuit、2-bit comparator |
| Week_11_02 | BNE truth table and FSM |
| Week_12_02 | register window with 16 windows、graph coloring register allocation |

---

## 5. 复习建议

> [!tip] 使用方式
> 先按 [[00_计算机组成原理_题型总览]] 复习套路；如果某类题还不熟，再回到本页挑对应 PPT 原题逐题展开。这样不会一开始就陷入逐页整理。

