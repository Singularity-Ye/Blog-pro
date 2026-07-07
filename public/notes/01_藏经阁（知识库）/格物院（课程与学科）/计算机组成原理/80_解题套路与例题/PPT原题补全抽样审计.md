---
title: PPT原题补全抽样审计
tags: [计算机组成原理, PPT练习, 原题补全, 抽样审计]
created: 2026-07-01
status: active
type: source-audit
---

# PPT原题补全抽样审计

> [!abstract] 审计范围
> 本轮优先抽查命中题目/例题较多、且与计算/分析题相关性高的 5 份 PPT：Week_02_02、Week_03_01、Week_07_02、Week_08_01、Week_09_01。结论是“代表例题覆盖了核心题型，但仍有若干正式 Exercise/Homework 可继续拆卡”。

---

## 1. 抽样统计

| PPT | 命中 slide | 已有代表题覆盖 | 建议补卡 | 可选补卡 |
|---|---:|---:|---:|---:|
| Week_02_02.pptx | 28 | 3 | 5 | 18 |
| Week_03_01.pptx | 20 | 7 | 1 | 12 |
| Week_07_02.pptx | 27 | 6 | 10 | 7 |
| Week_08_01.pptx | 21 | 8 | 4 | 4 |
| Week_09_01.pptx | 22 | 5 | 6 | 10 |

---

## 2. 逐页判断

## Week_02_02.pptx

| Slide | 初步判断 | 已有代表题覆盖 | 摘要 |
|---:|---|---|---|
| 2 | 建议补卡 | - | Table of Contents Machine Instruction Characteristics What is an Instruction? Instruction Set Architecture (ISA) Concept Instruction Representation Instruction Elements: Opcode and Operand Instruction Format Register Organization Instruction Classification Instruction Cycle Preliminary Concept Fetch and Execute Basic Flow In-class Exercise Summary and Thought Questions Assignment 1 Next Lecture Preview |
| 5 | 可选补卡 | - | Instruction Set Architecture (ISA) Concept Definition (Chapter 12.1) Instruction Set Architecture is the programmer-visible attributes of the computer , serving as the interface between hardware and software. ISA Components Importance of ISA Software Compatibility : Different implementations of same ISA can run same programs Hardware Design Foundation : Guides CPU microarchitecture design Performance Impact : ISA des... |
| 6 | 可选补卡 | - | Functions of Instructions Four Major Operation Types Operation Type Description Examples Processor-Memory Data transfer between processor and memory Load, Store Processor-I/O Data transfer between peripherals and processor Input, Output Data Processing Arithmetic or logic operations on data Addition, Comparison Control Change instruction execution sequence Jump, Call |
| 9 | 可选补卡 | - | Instruction Format Instruction Format Types Fixed-Length Instruction Example (ARM 32-bit) ┌─────────┬─────────┬─────────┬─────────┐ │ Condition │ Opcode │ Register1 │Register2 │ │ (4 bits) │(8 bits) │ (4 bits) │ (4 bits) │ └─────────┴─────────┴─────────┴─────────┘ 19 0 Variable-Length Instruction Example (x86) Short: MOV AL, 0x55 (2 bytes) Medium: ADD AX, BX (2-3 bytes) Long: MOV EAX, [EBX+ECX*4+0x1000] (7+ bytes) Ty... |
| 10 | 已拆代表题/高度覆盖 | [[例题_DMA与中断方式CPU时间比较]] | Register Organization Register Type Comparison Register Count Comparison Impact of Register Count on Performance More Registers → Less memory access → Lower CPI But → Increased context switch overhead → Slower interrupt handling Type Characteristics Usage Examples General Purpose Registers (GPR) Can be used for multiple operations Data storage, address calculation EAX, EBX, ECX, EDX Dedicated Registers Have specific ... |
| 12 | 可选补卡 | - | Opcode (Operation Code) Function Specifies the type of operation to be performed Characteristics Determines the instruction’s function Number of bits determines number of instructions Example: 4-bit opcode → 2^4 = 16 different instructions Common Opcode Examples Opcode (Binary) Mnemonic Function 0001 LOAD Load from memory to AC 0010 STORE Store from AC to memory 0101 ADD Add to AC 0110 SUB Subtract from AC |
| 13 | 可选补卡 | - | Operand Function Specifies the object of the operation (data or address of data) Operand Sources Source Description Example Memory Data in storage LOAD 940 Register Data in CPU registers ADD R1, R2 I/O Device Data in peripherals IN PORT1 Instruction Itself Data directly in instruction ADD #5 |
| 14 | 可选补卡 | - | Number of Operands Instructions with Different Address Counts Type Format Example Three-Address OP A, B, C ADD A, B, C (C = A + B) Two-Address OP A, B ADD A, B (A = A + B) One-Address OP A ADD A (AC = AC + A) Zero-Address OP ADD (Add top two stack elements) |
| 15 | 可选补卡 | - | Example Machine: Hypothetical Computer Instruction Format (16-bit) ┌───────────┬─────────────────┐ │ 4-bit Opcode │ 12-bit Address │ │ (Opcode) │ (Address) │ └───────────┴─────────────────┘ 0 4 15 Registers Register Name Function PC Program Counter Next instruction address IR Instruction Register Current executing instruction AC Accumulator Temporary data storage |
| 18 | 可选补卡 | - | Data Transfer Instructions Function Transfer data between memory, registers, and I/O devices Common Instructions Instruction Function Example LOAD Load from memory to register LOAD 940 STORE Store from register to memory STORE 941 MOVE Transfer between registers MOVE R1, R2 PUSH Push to stack PUSH R1 POP Pop from stack POP R2 |
| 19 | 可选补卡 | - | Arithmetic/Logic Instructions Function Perform arithmetic or logic operations on data Arithmetic Instructions Logic Instructions Instruction Function Example ADD Addition ADD 941 SUB Subtraction SUB 941 MUL Multiplication MUL R1 DIV Division DIV R1 Instruction Function Example AND Logical AND AND R1 OR Logical OR OR R1 NOT Logical NOT NOT AC XOR Logical XOR XOR R1 |
| 20 | 可选补卡 | - | Control Flow Instructions Function Change the execution sequence of instructions Common Instructions Instruction Function Example JMP Unconditional jump JMP 200 JZ Jump if zero JZ 200 JNZ Jump if not zero JNZ 200 CALL Call subroutine CALL FUNC RET Return from subroutine RET |
| 21 | 可选补卡 | - | I/O Instructions Function Exchange data with external devices Common Instructions Instruction Function Example IN Read from input device IN PORT1 OUT Write to output device OUT PORT2 WAIT Wait for device ready WAIT DISK |
| 23 | 可选补卡 | - | Modern Processor Instruction Examples |
| 24 | 概念/思考题，暂不拆卡 | - | Classroom Interactive Questions Question 1: Instruction Type Identification // C code snippet int a = 10 ; // What type of instruction? int b = a + 5 ; // What type of instruction? if (a > b) { ... } // What type of instruction? printf( "%d" , a); // What type of instruction? A nswers ： int a = 10; - Data Transfer Instruction (immediate load) int b = a + 5; - Arithmetic Instruction (addition) + Data Transfer if (a > ... |
| 33 | 可选补卡 | - | Detailed Execute Cycle Process Steps (using ADD instruction as example) Instruction Decode : Analyze opcode in IR Fetch Operand : Read data from memory based on address Execute Operation : ALU performs addition Store Result : Store result in AC or memory |
| 34 | 可选补卡 | - | Complete Instruction Cycle Example Program Fragment Address 300: LOAD 940 ; Load data from address 940 to AC Address 301: ADD 941 ; Add data from address 941 Address 302: STORE 941 ; Store result to address 941 Execution Process Requires 3 instruction cycles, each cycle contains fetch and execute phases |
| 35 | 可选补卡 | - | Example 1: First Instruction LOAD 940 Fetch Phase Execute Phase Step Operation Result 1 PC(300) → MAR MAR = 300 2 Read Memory MBR = 1940 3 MBR → IR IR = 1940 4 PC + 1 PC = 301 Step Operation Result 1 Decode Identify as LOAD 2 Read address 940 AC = M[940] |
| 36 | 可选补卡 | - | Example 2: Second Instruction ADD 941 Fetch Phase Execute Phase Step Operation Result 1 PC(301) → MAR MAR = 301 2 Read Memory MBR = 5941 3 MBR → IR IR = 5941 4 PC + 1 PC = 302 Step Operation Result 1 Decode Identify as ADD 2 Read address 941 Temp = M[941] 3 AC + Temp AC = AC + M[941] |
| 37 | 可选补卡 | - | Example 3: Third Instruction STORE 941 Fetch Phase Execute Phase Step Operation Result 1 PC(302) → MAR MAR = 302 2 Read Memory MBR = 2941 3 MBR → IR IR = 2941 4 PC + 1 PC = 303 Step Operation Result 1 Decode Identify as STORE 2 Write address 941 M[941] = AC |
| 38 | 建议补卡 | - | 6. In-class Exercise |
| 39 | 建议补卡 | - | Exercise: Instruction Cycle Analysis Problem Assume a simple program as follows: Address 100: LOAD 200 ; Load data from address 200 to AC Address 101: ADD 201 ; Add data from address 201 Address 102: STORE 202 ; Store result to address 202 Given: - Initial PC = 100 - Memory[200] = 50 - Memory[201] = 30 Questions : 1. After executing the first instruction, what are the values of AC and PC? 2. After executing all instr... |
| 40 | 建议补卡 | - | Exercise: Solution Solution 1 After executing first instruction (LOAD 200): - AC = 50 (value loaded from memory 200) - PC = 101 (automatically incremented by 1, pointing to next instruction) Solution 2 After executing all instructions: - Memory[202] = 80 (50 + 30 = 80) Solution 3 After program completion: - PC = 103 (pointing to next instruction to be executed) |
| 41 | 概念/思考题，暂不拆卡 | - | 7. Summary and Thought Questions Key Concept 1: Instruction Set Architecture (ISA) Definition : Programmer-visible computer attributes, hardware-software interface Components : Instruction format, data types, register organization, addressing modes Importance : Determines software compatibility and hardware design foundation Key Concept 2: Instruction Elements Opcode : Specifies operation type Operand : Specifies ope... |
| 43 | 可选补卡 | - | Thought Questions Basic Questions What are the two basic elements of an instruction? What is the role of each? What is Instruction Set Architecture (ISA)? What does it include? List four types of instructions with an example for each. What is an instruction cycle? What two sub-cycles does it contain? What roles do MAR and MBR play in the instruction cycle? Advanced Questions Why does the PC register need to be increm... |
| 44 | 建议补卡 | - | 8. Assignment 1 |
| 45 | 已拆代表题/高度覆盖 | [[例题_CPU执行时间与CPI调整]]、[[例题_阿姆达尔定律_求处理器数量]] | Assignment 1: Performance Calculation and Amdahl’s Law Problem 1 (CPU Performance Formula) A program executes 3 million instructions on a 500MHz processor with CPI of 2.0. Questions : 1. What is the execution time of this program? 2. If CPI is reduced to 1.5, what does the execution time become? 3. How much is the performance improvement (speedup)? |
| 46 | 已拆代表题/高度覆盖 | [[例题_阿姆达尔定律_求处理器数量]] | Assignment 1 (Continued) Problem 2 (Amdahl’s Law) 80% of execution time in a system can be parallelized. Questions : 1. What is the speedup with 8 processors? 2. What is the speedup with 32 processors? 3. What is the theoretical maximum speedup? 4. If you want to achieve 4x speedup, how many processors are needed at minimum? Submission Requirements Deadline : Before next class (Week 3) Submission Method : Learning pl... |

## Week_03_01.pptx

| Slide | 初步判断 | 已有代表题覆盖 | 摘要 |
|---:|---|---|---|
| 2 | 已拆代表题/高度覆盖 | [[例题_IEEE754_负小数转单精度浮点]]、[[例题_补码作业三组加法溢出]]、[[例题_补码加法溢出判断]] | Table of Contents Number Systems: Binary and Hexadecimal Unsigned Integer Representation Signed Integers: Sign-Magnitude, One’s Complement, Two’s Complement Principles and Advantages of Two’s Complement IEEE 754 Floating-Point Standard Floating-Point Range and Precision Integer vs Floating-Point Comparison Summary and Exercises |
| 5 | 可选补卡 | - | Textbook Figure : Figure 9.1 shows decimal to binary conversion example |
| 6 | 可选补卡 | - | 1.2 Common Number Systems Comparison Number System Base Digits Example Binary 2 0, 1 10110110 Decimal 10 0-9 182 Hexadecimal 16 0-9, A-F B6 |
| 7 | 可选补卡 | - | 1.3 Binary and Hexadecimal Conversion Conversion Rules 1 Hexadecimal digit = 4 Binary bits: Conversion Examples Binary to Hexadecimal: 1011 0110 → B6 Steps: - 1011 = B - 0110 = 6 Hexadecimal to Binary: F3A → 1111 0011 1010 Steps: - F → 1111 - 3 → 0011 - A → 1010 Hex Binary Hex Binary 0 0000 8 1000 1 0001 9 1001 2 0010 A 1010 3 0011 B 1011 4 0100 C 1100 5 0101 D 1101 6 0110 E 1110 7 0111 F 1111 |
| 8 | 可选补卡 | - | 1.4 Number System Representation in C #include <stdio.h> int main() { int decimal = 182 ; // Decimal int hex = 0xB6 ; // Hexadecimal (prefix 0x) int binary = 0b10110110 ; // Binary (C99 extension, prefix 0b) printf( "Decimal: %d\n" , decimal); printf( "Hexadecimal: 0x%X\n" , hex); printf( "Binary: 0b%08b\n" , binary); // Output: all are 182 return 0 ; } Textbook Figure : Figure 9.2 shows decimal fraction to binary co... |
| 11 | 可选补卡 | - | 2.2 Unsigned Integer Encoding Method: Expansion by Weight Binary: b_{n-1} b_{n-2} … b_1 b_0 Value = Σ(b_i × 2^i) Example: 8-bit unsigned number 10110110 Value = 1×2^7 + 0×2^6 + 1×2^5 + 1×2^4 + 0×2^3 + 1×2^2 + 1×2^1 + 0×2^0 = 128 + 0 + 32 + 16 + 0 + 4 + 2 + 0 = 182 |
| 12 | 可选补卡 | - | 2.3 Unsigned Integer Operations Example Addition: 10110110 + 00101001 10110110 (182) + 00101001 (41) ---------- 11011111 (223) Overflow Example: 11111111 (255) + 00000001 (1) ---------- 1 00000000 (256, but 8-bit can only keep 00000000) Result: 0 (Overflow!) |
| 16 | 可选补卡 | - | 3.2 Sign-Magnitude Definition Most significant bit: Sign bit (0=positive, 1=negative) Remaining bits: Absolute value of number Example (8-bit): - +5: 00000101 - -5: 10000101 - +0: 00000000 - -0: 10000000 Problems with Sign-Magnitude Problem 1: Two zeros - +0: 00000000 - -0: 10000000 Problem 2: Complex addition (+5) + (-3): 00000101 +10000011 ---------- 10001000 = -8 (Wrong!) Requires additional circuits to judge sign... |
| 17 | 可选补卡 | - | 3.3 One’s Complement Definition Positive numbers: Same as sign-magnitude Negative numbers: Sign bit is 1, magnitude bits inverted Example (8-bit): - +5: 00000101 - -5: 11111010 (sign bit 1, magnitude bits inverted) - +0: 00000000 - -0: 11111111 One’s Complement Addition Rule: End-around carry Example: (+5) + (-3) 00000101 (+5) +11111100 (-3 one's complement) ---------- 1 00000001 ↑ End-around carry 00000001 + 1 -----... |
| 18 | 已拆代表题/高度覆盖 | [[例题_补码作业三组加法溢出]]、[[例题_补码加法溢出判断]] | 3.4 Two’s Complement Definition Positive numbers: Same as sign-magnitude Negative numbers: One’s complement + 1 (or: sign bit 1, invert magnitude bits and add 1) Example (8-bit): - +5: 00000101 - -5: 11111011 (one’s complement 11111010 + 1) - +0: 00000000 - -0: 00000000 (Unique!) Modular Arithmetic Principle of Two’s Complement Modulus: 2^n 8-bit two’s complement modulus: 2^8 = 256 Negative number representation: - -... |
| 23 | 已拆代表题/高度覆盖 | [[例题_补码作业三组加法溢出]]、[[例题_补码加法溢出判断]] | Advantage 2: Simplified Addition Circuit Two’s complement addition: Add directly, ignore MSB carry Example 1: (+5) + (-3) 00000101 (+5) + 11111101 (-3 two's complement) ---------- 1 00000010 ↑ Ignore Result: 00000010 = +2 ✓ Example 2: (-5) + (-3) 11111011 (-5) + 11111101 (-3) ---------- 1 11111000 ↑ Ignore Result: 11111000 = -8 ✓ |
| 24 | 可选补卡 | - | Advantage 3: Subtraction Becomes Addition A - B = A + (-B) Example: 7 - 3 = 7 + (-3) 00000111 (7) + 11111101 (-3 two's complement) ---------- 1 00000100 Result: 4 ✓ Hardware Implementation: Only need adder, no subtractor needed! |
| 25 | 已拆代表题/高度覆盖 | [[例题_补码作业三组加法溢出]]、[[例题_补码加法溢出判断]] | 4.3 Two’s Complement Overflow Detection Overflow Conditions Positive overflow: Positive + Positive = Negative Negative overflow: Negative + Negative = Positive Detection method: Sign bit carry XOR MSB magnitude carry = 1 means overflow Examples Positive overflow (8-bit): 01111111 (+127) + 00000001 (+1) ---------- 10000000 (-128) ← Wrong! Overflow Negative overflow (8-bit): 10000000 (-128) + 11111111 (-1) ---------- 1... |
| 31 | 可选补卡 | - | 5.5 Floating-Point Representation Example Example: Convert -12.75 to 32-bit Floating-Point Step 1: Convert to binary - 12.75 = 1100.11 Step 2: Normalize - 1100.11 = 1.10011 × 2^3 Step 3: Determine fields - S = 1 (negative) - E = 3 + 127 = 130 = 10000010 - M = 10011000000000000000000 (remove implicit 1) Step 4: Combine - 1 10000010 10011000000000000000000 - = 0xC14C0000 |
| 35 | 可选补卡 | - | 6.2 Floating-Point Precision Significant Digits 32-bit: About 7 significant digits 64-bit: About 15-16 significant digits Example (32-bit): - 3.141592 × 10^0 (can be exactly represented) - 3.14159265 × 10^0 (precision loss!) |
| 36 | 可选补卡 | - | 6.3 Floating-Point Precision Issue Example #include <stdio.h> int main() { float a = 0.1 f; float b = 0.2 f; float c = a + b; printf( "0.1 + 0.2 = %.10f\n" , c); // Output: 0.3000000119 (not exactly 0.3!) if (c == 0.3 f) { printf( "Equal\n" ); } else { printf( "Not equal\n" ); // Executes here } return 0 ; } Reason 0.1 in binary: 0.0001100110011… (infinite repeating) Cannot be exactly represented! |
| 41 | 已拆代表题/高度覆盖 | [[例题_IEEE754_负小数转单精度浮点]]、[[例题_补码作业三组加法溢出]]、[[例题_补码加法溢出判断]] | 7.2 Precision Comparison 32-bit Integer (Two’s Complement): - Can exactly represent all integers in range - Example: 16,777,217 can be exactly represented - Difference between adjacent representable numbers: always 1 32-bit Floating-Point (IEEE 754): - Precision loss for large numbers - Example: 16,777,217 may not be exactly representable (above 2^24) - Difference between adjacent representable numbers: increases wit... |
| 45 | 建议补卡 | - | 8. Summary and Exercises |
| 49 | 已拆代表题/高度覆盖 | [[例题_IEEE754_负小数转单精度浮点]]、[[例题_补码作业三组加法溢出]]、[[例题_补码加法溢出判断]] | 8.2 Classroom Exercises Exercise 1: Convert decimal number -12.75 to 32-bit IEEE 754 floating-point (hexadecimal) Answer: Step 1: Sign bit - Negative → S = 1 Step 2: Convert to binary 12.75 = 1100.11 Step 3: Normalize 1.10011 × 2^3 Step 4: Exponent E = 3 + 127 = 130 = 10000010 Step 5: Mantissa M = 10011000000000000000000 Step 6: Combine = 0xC14C0000 Exercise 2: Calculate 8-bit two’s complement representation of -5 An... |
| 50 | 已拆代表题/高度覆盖 | [[例题_补码作业三组加法溢出]]、[[例题_补码加法溢出判断]] | 8.3 Homework Convert the following decimal numbers to 8-bit two’s complement: -1, -10, -128, +127 Convert the following 8-bit two’s complement to decimal: 10000000, 10000001, 11111111, 01111111 Calculate the following two’s complement addition (8-bit), determine if overflow occurs: 01000001 + 00111111 11000000 + 10100000 01111111 + 00000001 Why does 0.1 + 0.2 ≠ 0.3 (in floating-point arithmetic)? Homework Reference A... |

## Week_07_02.pptx

| Slide | 初步判断 | 已有代表题覆盖 | 摘要 |
|---:|---|---|---|
| 2 | 建议补卡 | - | Table of Contents Block Replacement Algorithms Write Policies Cache Design Exercises Hit Rate Calculation Summary and Thought Questions Next Lecture Preview |
| 4 | 概念/思考题，暂不拆卡 | - | Problem: Which Block to Replace? Cache is full, need to load new block: Which old block to replace? Fully associative/Set associative need replacement algorithm Direct mapping doesn't need (fixed position) |
| 6 | 可选补卡 | - | Replacement Algorithm Example |
| 8 | 可选补卡 | - | C Code Example: Random Replacement Algorithm // Random replacement algorithm #include <stdlib.h> #define CACHE_ROWS 64 int random_replace() { // Randomly select a row to replace int row = rand() % CACHE_ROWS; return row; // Return the row number to replace } |
| 9 | 已拆代表题/高度覆盖 | [[例题_FIFO与LRU命中率追踪]] | FIFO (First In First Out) Principle Replace the block that entered Cache earliest Queue management: New block → Queue tail Replace → Queue head Example Cache has 4 rows, by entry time: A, B, C, D New block E needs to be placed: Replace A (earliest entry) Queue becomes: B, C, D, E |
| 12 | 已拆代表题/高度覆盖 | [[例题_FIFO与LRU命中率追踪]] | LRU Example Cache 4 rows, access times: Row 0: 100 cycles ago Row 1: 5 cycles ago Row 2: 50 cycles ago Row 3: 10 cycles ago Replace: Row 0 (longest unused) |
| 14 | 已拆代表题/高度覆盖 | [[例题_FIFO与LRU命中率追踪]] | C Code Example: LRU Replacement Algorithm // LRU replacement algorithm implementation #define CACHE_ROWS 64 typedef struct { int valid; unsigned int timestamp; // Timestamp } CacheRow; CacheRow cache[CACHE_ROWS]; unsigned int global_counter = 0 ; int lru_replace() { int lru_row = 0 ; unsigned int min_time = cache[ 0 ].timestamp; // Find the least recently used row for ( int i = 1 ; i < CACHE_ROWS; i++) { if (cache[i]... |
| 17 | 可选补卡 | - | L F U Example Cache 4 rows, access counts: Row 0: 5 accesses Row 1: 100 accesses Row 2: 10 accesses Row 3: 2 accesses Replace: Row 3 (lowest frequency) |
| 19 | 可选补卡 | - | C Code Example: LFU Replacement Algorithm // LFU replacement algorithm #define CACHE_ROWS 64 typedef struct { int valid; unsigned int frequency; // Access frequency } LFUCacheRow; LFUCacheRow lfu_cache[CACHE_ROWS]; void access_block( int index) { // Increment frequency on access lfu_cache[index].frequency++; } int lfu_replace() { int lfu_row = 0 ; unsigned int min_freq = lfu_cache[ 0 ].frequency; // Find the least fr... |
| 21 | 概念/思考题，暂不拆卡 | - | Write Operation Problem When CPU writes to Cache: - Cache data is updated - What about main memory data? Two strategies: - Write Through - Write Back |
| 24 | 可选补卡 | - | C Code Example: Write Through Policy // Write through policy #define CACHE_ROWS 64 typedef struct { unsigned int tag; int valid; unsigned char data[ 32 ]; int dirty; // Write through doesn't need dirty bit } WriteThroughCache; void write_through(Cache *cache, int index, unsigned char *data) { // Update both Cache and main memory memcpy(cache->rows[index].data, data, 32 ); write_to_main_memory(index, data); // Write t... |
| 25 | 概念/思考题，暂不拆卡 | - | Write Buffer Optimization Problem: Writing to main memory is slow Solution: Write Buffer - Write operations placed in buffer - Slowly write main memory in background - CPU continues execution Significant performance improvement! |
| 28 | 可选补卡 | - | C Code Example: Write Back Policy // Write back policy typedef struct { unsigned int tag; int valid; unsigned char data[ 32 ]; int dirty; // Dirty bit needed } WriteBackCache; void write_back(WriteBackCache *cache, int index, unsigned char *data) { // Only update Cache, set dirty bit memcpy(cache->rows[index].data, data, 32 ); cache->rows[index].dirty = 1 ; // Mark as modified } void replace_block(WriteBackCache *cac... |
| 30 | 概念/思考题，暂不拆卡 | - | Write Miss Policies Problem CPU writes data, but not in Cache: How to handle? Write Allocate Load to Cache, then write Advantage: Subsequent writes are fast Disadvantage: First time is slow No-Write Allocate Write directly to main memory, don't load to Cache Advantage: Simple Disadvantage: Subsequent writes still slow |
| 31 | 可选补卡 | - | C Code Example: Write Allocate Policy // Write allocate policy void write_with_allocate( unsigned int addr, unsigned char *data) { int hit = cache_access(addr); if (!hit) { // Miss: first load to Cache load_block_to_cache(addr); } // Write to Cache write_cache(addr, data); } |
| 33 | 建议补卡 | - | 3. Cache Design Exercises |
| 34 | 建议补卡 | - | Exercise 1: Direct Mapping Calculation Conditions: - Main Memory: 64KB - Cache: 1KB - Block Size: 32 bytes Questions: 1. How many Cache rows? 2. How many main memory blocks? 3. How many different blocks can each row hold? |
| 36 | 建议补卡 | - | Exercise 2: Address Resolution Conditions: - 32-bit address - 4-way Set Associative Cache - Cache Capacity: 64KB - Block Size: 64 bytes Question: How many bits for Tag, Index, Offset? |
| 38 | 建议补卡 | - | Exercise 3: Hit Rate Calculation Address sequence (byte addresses): 0, 4, 8, 12, 16, 20, 24, 28 Cache: - Direct mapped - 4 rows - 16 bytes per block Calculate hit rate |
| 40 | 已拆代表题/高度覆盖 | [[例题_FIFO与LRU命中率追踪]] | Core Concepts Review Direct Mapping: Fixed position, simple Fully Associative: Any position, flexible Set Associative: Compromise, combines advantages of both Thought Questions Under what circumstances is LRU algorithm worse than random? Why do modern processors mostly use write back policy? What is the purpose of a write buffer? 5. Summary and Thought Questions |
| 41 | 建议补卡 | - | 6. Homework |
| 42 | 已拆代表题/高度覆盖 | [[例题_FIFO与LRU命中率追踪]] | Homework 1: Replacement Algorithm Performance Analysis Question: Given the following Cache access sequence, calculate hit rates using FIFO and LRU algorithms: Access sequence (block numbers): 0, 1, 2, 3, 0, 1, 4, 5, 0, 1 Cache configuration: 4 rows, fully associative mapping |
| 43 | 已拆代表题/高度覆盖 | [[例题_FIFO与LRU命中率追踪]] | Homework 1: Replacement Algorithm Performance Analysis Reference Answer: FIFO Algorithm: Access: 0(M), 1(M), 2(M), 3(M), 0(H), 1(H), 4(M replace 0), 5(M replace 1), 0(M replace 2), 1(M replace 3) Hits: 2 times (0, 1) Hit rate = 2/10 = 20% LRU Algorithm: Access: 0(M), 1(M), 2(M), 3(M), 0(H), 1(H), 4(M replace 2), 5(M replace 3), 0(H), 1(H) Hits: 4 times (0, 1, 0, 1) Hit rate = 4/10 = 40% Conclusion: LRU performance is... |
| 44 | 建议补卡 | - | Homework 2: Write Policy Design Question: Design a write policy combination scheme that meets the following requirements: 1. Suitable for multi-core processor environment 2. Consider Cache coherence issues 3. Explain the reasoning for your choices |
| 45 | 建议补卡 | - | Homework 2: Write Policy Design Reference Answer: Recommended scheme: Write Back + Write Allocate + Coherence Protocol Reasons: 1. Write back reduces bus traffic, suitable for multi-core shared bus 2. Write allocate utilizes spatial locality, improves subsequent write performance 3. MESI or similar Cache coherence protocol needed to ensure data consistency 4. Write buffer reduces write latency Implementation points: ... |
| 46 | 建议补卡 | - | Homework 3: Cache Performance Optimization Question: Analyze the Cache performance of the following code and provide optimization suggestions: // Code 1 for ( int i = 0 ; i < N; i++) { sum += data[i]; data[i] = sum * 2 ; // Write operation } // Code 2 for ( int i = 0 ; i < N; i++) { sum += data[i]; } for ( int i = 0 ; i < N; i++) { data[i] = sum * 2 ; } |
| 47 | 建议补卡 | - | Homework 3: Cache Performance Optimization Reference Answer: Code 1 Analysis: - Each iteration reads and writes the same location - Write back policy: only writes Cache, good performance - Write through policy: writes main memory every time, poor performance Code 2 Analysis: - Reads and writes are separated - First loop: pure read, good spatial locality - Second loop: pure write, good spatial locality - Overall perfo... |

## Week_08_01.pptx

| Slide | 初步判断 | 已有代表题覆盖 | 摘要 |
|---:|---|---|---|
| 2 | 概念/思考题，暂不拆卡 | - | Table of Contents Cache Performance Calculation Multi-level Cache External Memory System Overview Disk Performance Parameters and Calculation Summary and Thought Questions Next Lecture Preview |
| 5 | 已拆代表题/高度覆盖 | [[例题_多级Cache_AMAT计算]] | Example 1: Single-level Cache Given: - Hit Time: 1 cycle - Miss Rate: 5% - Miss Penalty: 100 cycles AMAT = 1 + 0.05 × 100 = 1 + 5 = 6 cycles Without Cache: 100 cycles Speedup: 100 / 6 ≈ 16.7x |
| 6 | 已拆代表题/高度覆盖 | [[例题_多级Cache_AMAT计算]] | Example 2: Different Miss Rate Comparison Hit Time: 1 cycle Miss Penalty: 100 cycles Miss Rate 1%: AMAT = 1 + 0.01 × 100 = 2 cycles Miss Rate 2%: AMAT = 1 + 0.02 × 100 = 3 cycles Miss Rate 5%: AMAT = 1 + 0.05 × 100 = 6 cycles Miss Rate 10%: AMAT = 1 + 0.10 × 100 = 11 cycles Conclusion: As miss rate increases, performance drops sharply! C Code Example: AMAT Calculation // Calculate Average Memory Access Time (AMAT) fl... |
| 9 | 概念/思考题，暂不拆卡 | - | Why Need Multi-level Cache? Problem: - Small L1 Cache → High miss rate - Large L1 Cache → Slow access Solution: Multi-level Cache hierarchy - L1: Small and fast - L2: Larger, slightly slower - L3: Even larger, slower |
| 10 | 已拆代表题/高度覆盖 | [[例题_多级Cache_AMAT计算]] | Multi-level Cache AMAT AMAT = L1_HitTime + L1_MissRate × (L2_HitTime + L2_MissRate × Memory_Penalty) C Code Example: Multi-level Cache AMAT Calculation // Calculate multi-level Cache AMAT float calculate_multilevel_AMAT( float l1_hit, float l1_miss, float l2_hit, float l2_miss, float mem_penalty) { float l2_amat = l2_hit + l2_miss * mem_penalty; return l1_hit + l1_miss * l2_amat; } // Example: Three-level storage sys... |
| 11 | 已拆代表题/高度覆盖 | [[例题_多级Cache_AMAT计算]] | Multi-level Cache Example Three-level storage system: - L1: 1 cycle, 5% miss rate - L2: 10 cycles, 20% miss rate - Main Memory: 100 cycles AMAT = 1 + 0.05 × (10 + 0.20 × 100) = 1 + 0.05 × (10 + 20) = 1 + 0.05 × 30 = 1 + 1.5 = 2.5 cycles Compared to single-level L1 (6 cycles), significant improvement! |
| 13 | 可选补卡 | - | C Code Example: Get Cache Information #include <stdio.h> #include <stdlib.h> #include <string.h> #define PATH_PREFIX "/sys/devices/system/cpu/cpu0/cache/" // 读取 sysfs 文件并打印 void read_cache_info(const char *index, const char *item, const char *label) { char path[256], buf[64]; FILE *fp; // 构建文件路径: / sys/.../cpu0/cache/index0/size snprintf(path, sizeof(path), "%s%s/%s", PATH_PREFIX, index, item); fp = fopen(path, "r");... |
| 15 | 概念/思考题，暂不拆卡 | - | Why Need External Memory? Problem 1: Limited Main Memory Capacity Program and data total: 1TB Physical RAM: 8GB How to solve? Problem 2: Data Persistence After power off: - Data in RAM is lost - Need permanent storage External memory solves both problems! |
| 22 | 可选补卡 | - | Disk Access Time Calculation Total Access Time = Seek Time + Rotational Latency + Transfer Time Example (7200 rpm disk): - Average seek time: 5 ms - Average rotational latency: 4.16 ms - Transfer time: 0.1 ms (reading 4KB) Total Time = 5 + 4.16 + 0.1 = 9.26 ms Equivalent to about 92600 cycles (100ns/cycle)! |
| 23 | 可选补卡 | - | Disk Access Time Calculation C Code Example: Disk Access Time Calculation // Calculate disk access time float calculate_disk_access( float seek_time, float rpm, float transfer_time) { // Average rotational latency = 0.5 / (rpm/60) seconds float rotational_latency = 0.5 * 60.0 / rpm * 1000 ; // ms return seek_time + rotational_latency + transfer_time; } // Example: 7200 rpm disk void test_disk_performance() { float ac... |
| 25 | 可选补卡 | - | Sequential Access vs Random Access C Code Example: Sequential vs Random Access // Sequential vs Random access performance comparison void compare_access_patterns() { float sequential_time = 5.0 + 4.16 + 0.1 ; // one seek float random_time = ( 5.0 + 4.16 + 0.1 ) * 1000 ; // 1000 seeks printf( "Sequential (1000 blocks): %.2f ms\n" , sequential_time); printf( "Random (1000 blocks): %.2f ms\n" , random_time); printf( "Sp... |
| 27 | 概念/思考题，暂不拆卡 | - | 5. Summary and Thought Questions |
| 29 | 概念/思考题，暂不拆卡 | - | Thought Questions Why is L2 Cache miss rate typically much higher than L1? Why is sequential disk access much faster than random access? If a program frequently performs disk I/O, will adding physical memory help? Why? |
| 30 | 建议补卡 | - | Classroom Exercises |
| 31 | 已拆代表题/高度覆盖 | [[例题_多级Cache_AMAT计算]] | Exercise 1: AMAT Calculation Question: Calculate the average access time for the following Cache configurations: Configuration A: - Hit Time: 2 cycles - Miss Rate: 3% - Miss Penalty: 50 cycles Configuration B: - Hit Time: 1 cycle - Miss Rate: 8% - Miss Penalty: 80 cycles Question: Which configuration has better performance? Answer: Configuration A: AMAT = 2 + 0.03 × 50 = 2 + 1.5 = 3.5 cycles Configuration B: AMAT = 1... |
| 32 | 已拆代表题/高度覆盖 | [[例题_多级Cache_AMAT计算]] | Exercise 2: Multi-level Cache Performance Analysis Question: A system uses two-level Cache with the following configuration: L1 Cache: - Hit Time: 1 cycle - Miss Rate: 10% L2 Cache: - Hit Time: 15 cycles - Miss Rate: 30% (local miss rate) Main Memory Access: 200 cycles Questions: 1. Calculate AMAT 2. If L1 miss rate drops to 5%, what is the AMAT? Answer: 1. AMAT = 1 + 0.10 × (15 + 0.30 × 200) = 1 + 0.10 × (15 + 60) =... |
| 33 | 建议补卡 | - | Exercise 3: Disk Access Time Calculation Question: A disk has the following parameters: - Average seek time: 6 ms - Rotational speed: 7200 rpm - Sectors per track: 500 - Sector size: 512 bytes Questions: 1. What is the average rotational latency? 2. What is the transfer time for reading one sector? 3. What is the total time to read one sector? Answer: 1. Average rotational latency = 0.5 × 60/7200 = 4.17 ms 2. Transfe... |
| 34 | 建议补卡 | - | 6. Homework |
| 35 | 已拆代表题/高度覆盖 | [[例题_多级Cache_AMAT计算]] | Homework 1: AMAT Calculation and Optimization Question: A processor Cache configuration is as follows: L1 Cache: - Capacity: 32KB - Hit Time: 1 cycle - Miss Rate: 6% L2 Cache: - Capacity: 256KB - Hit Time: 12 cycles - Miss Rate: 25% (local miss rate) Main Memory Access: 150 cycles Questions: 1. Calculate the current system AMAT 2. If L1 miss rate is reduced to 3%, what is the AMAT? 3. If L2 miss rate is reduced to 10... |
| 36 | 建议补卡 | - | Homework 2: Disk Performance Analysis Question: A disk configuration is as follows: - Average seek time: 4 ms - Rotational speed: 10000 rpm - Sectors per track: 600 - Sector size: 512 bytes Program access patterns: - Sequential read of file (1000 contiguous sectors) - Random read of 1000 sectors Questions: 1. Calculate total time for sequential read 2. Calculate total time for random read 3. How many times faster is ... |
| 37 | 已拆代表题/高度覆盖 | [[例题_多级Cache_AMAT计算]] | Homework 3: Storage Hierarchy Comprehensive Design Question: Design a storage hierarchy system with the following requirements: Target AMAT: < 5 cycles Main Memory latency: 200 cycles Budget constraint: L1+L2 total area < 10mm² Available configurations: L1 Cache: - 16KB: 1 cycle, 8% miss rate - 32KB: 1.5 cycles, 5% miss rate - 64KB: 2 cycles, 3% miss rate L2 Cache: - 128KB: 10 cycles, 30% miss rate - 256KB: 12 cycles... |

## Week_09_01.pptx

| Slide | 初步判断 | 已有代表题覆盖 | 摘要 |
|---:|---|---|---|
| 9 | 可选补卡 | - | Peripheral Classification By Purpose Type Examples Human-Computer Interaction Keyboard, mouse, display Storage Devices Hard disk, SSD, USB drive Communication Devices Network card, modem Multimedia Sound card, graphics card |
| 10 | 可选补卡 | - | By Data Characteristics Type Characteristics Examples Block Devices Block-level access Hard disk, SSD Character Devices Character stream Keyboard, serial port Network Devices Packet transmission Network card |
| 14 | 概念/思考题，暂不拆卡 | - | Why Need I/O Modules? Problems: - CPU cannot directly connect to peripherals - Speed mismatch - Different signal types - Different data formats Solution: I/O Interface Module (I/O Controller) |
| 16 | 可选补卡 | - | C Code Example: I/O Module Register Definition // I/O Module Register Definition typedef struct { unsigned int data_reg; // Data register unsigned int status_reg; // Status register unsigned int control_reg; // Control register } IO_Module; // Status bit definitions #define IO_READY 0x01 #define IO_BUSY 0x02 #define IO_ERROR 0x04 #define IO_DONE 0x08 |
| 17 | 可选补卡 | - | Function 1: Data Buffering Purpose: - Temporarily store data - Match speed differences Example: CPU fast write → Buffer Buffer → Slow device (printer) |
| 18 | 可选补卡 | - | C Code Example: Data Buffer Simulation // Data Buffer Simulation #define BUFFER_SIZE 256 typedef struct { unsigned char buffer[BUFFER_SIZE]; int head; // Write pointer int tail; // Read pointer int count; // Current buffer data amount } RingBuffer; void init_buffer(RingBuffer* rb) { rb->head = 0 ; rb->tail = 0 ; rb->count = 0 ; } // CPU writes to buffer int write_to_buffer(RingBuffer* rb, unsigned char data) { if (rb... |
| 20 | 可选补卡 | - | C Code Example: Status Reporting Simulation // Status Reporting Simulation typedef enum { DEV_IDLE = 0 , DEV_BUSY, DEV_ERROR, DEV_DONE } DeviceStatus; typedef struct { DeviceStatus status; unsigned int error_code; } IO_Status; // Check device status IO_Status check_device_status( unsigned int base_addr) { IO_Status st; unsigned int status_reg = *( volatile unsigned int *)base_addr; if (status_reg & 0x04 ) { st.status... |
| 25 | 可选补卡 | - | Programmed I/O (Polling) Principle CPU continuously queries device status Waits for device to be ready before transferring data // Pseudo code example while (device_busy); // Busy wait data = read_data(); // Read data |
| 27 | 可选补卡 | - | Polling Method Examples // Keyboard input polling char read_key() { while ((keyboard_status & READY) == 0 ) { // Busy wait } return keyboard_data; } // Printer output polling void print_char( char c) { while ((printer_status & BUSY) != 0 ) { // Wait for printer to be idle } printer_data = c; printer_control = START; } |
| 29 | 可选补卡 | - | C Code Example: Polling Implementation // Complete Polling Implementation #define IO_BASE_ADDR 0x8000 #define IO_STATUS_REG *(volatile unsigned int*)(IO_BASE_ADDR) #define IO_DATA_REG *(volatile unsigned int*)(IO_BASE_ADDR + 4) #define IO_READY_BIT 0x01 void polling_io_write( unsigned char data) { // Wait for device ready while ((IO_STATUS_REG & IO_READY_BIT) == 0 ) { // Busy wait loop } // Write data IO_DATA_REG = d... |
| 30 | 可选补卡 | - | CPU Utilization Analysis Example: - Keyboard input: 10 characters/second - Polling frequency: 100 times/second - Each poll: 100 cycles - CPU frequency: 2 GHz Polling overhead: 100 times/second × 100 cycles = 10,000 cycles/second CPU utilization: 10,000 / (2 × 10^9) = 0.0005% Very low! But high-speed devices are different |
| 36 | 已拆代表题/高度覆盖 | [[例题_DMA与中断方式CPU时间比较]] | Interrupt Vector Table Purpose: - Store ISR entry addresses - Indexed by interrupt type number Structure: Interrupt Type Number → Interrupt Vector → ISR Entry Address Example: 0x08 → Timer interrupt handler 0x09 → Keyboard interrupt handler 0x21 → DOS system call (real mode) |
| 37 | 已拆代表题/高度覆盖 | [[例题_DMA与中断方式CPU时间比较]] | C Code Example: Interrupt Processing Simulation // Interrupt Service Routine (ISR) Simulation typedef void (*ISR_Handler)( void ); // Interrupt Vector Table (simplified) ISR_Handler interrupt_vector[ 256 ]; // Register interrupt handler void register_interrupt_handler( int irq, ISR_Handler handler) { interrupt_vector[irq] = handler; } // Simulate interrupt trigger void trigger_interrupt( int irq) { if (interrupt_vect... |
| 41 | 已拆代表题/高度覆盖 | [[例题_DMA与中断方式CPU时间比较]] | Thought Questions Why is polling method not suitable for high-speed devices? What is the purpose of the interrupt vector table in interrupt-driven I/O? Compare the differences between programmed I/O and interrupt-driven I/O in terms of CPU utilization and response time. |
| 42 | 建议补卡 | - | Practice Exercises |
| 43 | 建议补卡 | - | Exercise 1: I/O Module Performance Analysis Problem: A system uses programmed I/O to control a printer with the following parameters: - CPU frequency: 2 GHz - One poll requires: 200 cycles - Printer speed: 10 characters/second - Each transfer: 1 byte Questions: 1. How many polls per second does the CPU perform? 2. What is the CPU overhead for polling in cycles/second? 3. What is the CPU utilization? Answer: 1. Poll c... |
| 44 | 建议补卡 | - | Exercise 2: Buffer Design Problem: Design a ring buffer for UART serial communication: Requirements: - Buffer size: 128 bytes - Support CPU write and device read - Prevent overflow and underflow Questions: 1. How to determine buffer full/empty? 2. What happens if device reads slower than CPU writes? Answer: 1. Full/empty check: - Empty: head == tail and count == 0 - Full: count == BUFFER_SIZE - Or: (head + 1) % SIZE ... |
| 45 | 建议补卡 | - | Exercise 3: I/O Module Function Analysis Problem: Analyze which I/O module functions are needed for the following scenarios: Scenario A: Reading a file from disk to memory Scenario B: Outputting characters to a display Scenario C: Receiving a network packet Questions: 1. Which I/O module functions does each scenario need? 2. Why is data format conversion needed? Answer: Scenario A (Disk): - Data buffering (match disk... |
| 47 | 建议补卡 | - | 8. Homework |
| 48 | 已拆代表题/高度覆盖 | [[例题_DMA与中断方式CPU时间比较]] | Homework 1: I/O System Performance Analysis Problem: A system uses programmed I/O to control a data acquisition device with the following parameters: - CPU frequency: 3 GHz - One poll requires: 500 cycles - Data acquisition frequency: 1000 times/second - Each acquisition: 4 bytes Questions: 1. How many polls per second does the CPU need? (Assume 2000 polls/second) 2. What is the CPU overhead for polling? 3. How would... |
| 49 | 建议补卡 | - | Homework 2: I/O Module Design Problem: Design a simple I/O module register interface: Requirements: - 32-bit address space - Data register: 8 bits - Status register: 32 bits - Bit 0: READY - Bit 1: BUSY - Bit 2: ERROR - Bit 3: DONE - Control register: 32 bits - Bit 0: READ - Bit 1: WRITE - Bit 2: RESET Questions: 1. Draw the I/O module register structure 2. Write C code for CPU to read device data 3. How to detect an... |
| 50 | 已拆代表题/高度覆盖 | [[例题_DMA与中断方式CPU时间比较]] | Homework 3: Polling vs Interrupt Performance Comparison Problem: Compare the performance of polling and interrupt methods: Assumptions: - CPU frequency: 2 GHz - One poll: 200 cycles - Interrupt response: 100 cycles - Interrupt processing: 500 cycles - Device transfer frequency: N times/second Questions: 1. CPU overhead formula for polling method 2. CPU overhead formula for interrupt method 3. At what N are both metho... |


---

## 3. 初步补卡建议

| 优先级 | 来源 | 建议题卡 |
|---|---|---|
| S | Week_02_02 Assignment 1 | CPU Performance + Amdahl 作业原题补卡 |
| S | Week_03_01 Homework | 8-bit two's complement 全套转换与加法溢出补卡 |
| A | Week_07_02 Exercises/Homework | FIFO/LRU、write policy、write allocate 原题补卡 |
| A | Week_08_01 Examples/Exercises | local/global miss rate、multi-level AMAT 补卡 |
| A | Week_09_01 Exercises | Programmed I/O vs Interrupt vs DMA 概念/计算补卡 |


---

## 4. 已纳入代表例题库

| 来源 | 新增例题 |
|---|---|
| Week_02_02 | [[例题_LOAD_ADD_STORE指令周期跟踪]] |
| Week_07_02 | [[例题_直接映射Cache行数与主存块数]]、[[例题_4路组相联Cache地址划分]]、[[例题_直接映射Cache命中率_连续字节地址]]、[[例题_Cache写策略组合设计]]、[[例题_Cache代码访问模式优化]] |
| Week_08_01 | [[例题_磁盘访问时间计算_7200RPM]]、[[例题_顺序访问与随机访问磁盘时间比较]] |
| Week_09_01 | [[例题_程序查询IO打印机CPU开销]]、[[例题_IO模块寄存器接口设计]] |

---

## 5. 本轮处理决策

| 原建议 | 处理方式 | 说明 |
|---|---|---|
| Week_02_02 CPU Performance + Amdahl | 已由现有代表题覆盖 | 对应 [[例题_CPU执行时间与CPI调整]]、[[例题_阿姆达尔定律_求处理器数量]]，不重复拆卡 |
| Week_02_02 指令周期/数据流跟踪 | 新增代表题 | [[例题_LOAD_ADD_STORE指令周期跟踪]] |
| Week_03_01 two's complement conversion / overflow | 已由现有代表题覆盖 | 对应 [[例题_8位补码表示边界值]]、[[例题_8位补码反解十进制]]、[[例题_补码作业三组加法溢出]] |
| Week_07_02 Cache mapping / hit rate / write policy / optimization | 新增代表题 | 新增 5 张 Cache 原题卡，覆盖直接映射、组相联、命中率、写策略与代码访问模式 |
| Week_08_01 multi-level AMAT | 已由现有代表题覆盖 | 对应 [[例题_多级Cache_AMAT计算]]，不重复拆卡 |
| Week_08_01 disk access time / sequential vs random | 新增代表题 | [[例题_磁盘访问时间计算_7200RPM]]、[[例题_顺序访问与随机访问磁盘时间比较]] |
| Week_09_01 Programmed I/O / I/O module design | 新增代表题 | [[例题_程序查询IO打印机CPU开销]]、[[例题_IO模块寄存器接口设计]] |
| Week_09_01 Polling vs Interrupt vs DMA | 已由现有代表题覆盖 | 对应 [[例题_DMA与中断方式CPU时间比较]]，不重复拆卡 |

