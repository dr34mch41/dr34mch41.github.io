---
title: "python基础学习笔记2"
pubDate: 2026-02-13T11:31:09+08:00
updatedDate: 2026-04-05T08:39:46+08:00
description: "变量、数据类型、运算符 变量声明与赋值 Python 不需要写类型，也不需要分号，极大简化。 同一个变量可以随时改类型（动态类型）： 合法标"
tags:
  - "python"
---

### 变量、数据类型、运算符

#### 变量声明与赋值

Python 不需要写类型，也不需要分号，极大简化。

``` python
## C/C++                           # Python
int x = 10;                      x = 10
double y = 3.14;                 y = 3.14
string name = "Kai";             name = "Kai"
bool flag = true;                flag = True          # 注意大小写 True/False
```

同一个变量可以随时改类型（动态类型）：

``` python
x = 100          # 现在是 int
x = "hello"      # 现在变成 str
x = [1, 2, 3]    # 现在是 list
```

##### 合法标识符

``` python
age = 25                # 普通变量名，最常见
user_name = "Alice"     # 用下划线连接单词，清晰易读
_total = 100            # 下划线开头通常表示"内部使用"或"私有"
MAX_SIZE = 1024         # 全大写通常表示"常量"（固定不变的值）
calculate_area()        # 函数名，动词+名词
StudentInfo             # 类名，首字母大写（驼峰命名法）
__private_var           # 双下划线开头，有特殊含义
```

Python 3 允许使用 Unicode 字符作为标识符，可以用中文作为变量名，非 ASCII 标识符也是允许的了。

``` python
姓名 = "张三"  # 合法
π = 3.14159   # 合法
```

### 常用运算

#### 算术运算符

``` python
+  -  *  /  //  %  **
```

- `//` 是整除（向下取整）
- `**` 是幂（比 `pow()` 更常用）

``` python
5 // 2 → 2
5 ** 3 → 125
```

#### 比较运算符

``` python
==  !=  >  >=  <  <=
```

可以链式比较：`1 < x < 10`（C++ 不行）

#### 逻辑运算符

``` python
and  or  not
```

``` python
if age >= 18 and name != "":
    print("成年且名字不为空")
```

#### 身份运算符

``` python
is  /  is not
```

比较的是对象身份（内存地址），而 `==` 是值相等。

``` python
a is None
x is not y
```

#### 成员运算符

``` python
in  /  not in
```

``` python
"Kai" in name_list
5 in [1, 2, 3]
```

#### 赋值增强

``` python
+=  -=  *=  /=  //=  %=  **=
```

与 C/C++ 一样，但没有 `++` 和 `--`。

#### 链式赋值

``` python
a = b = c = 0
```

#### 多元赋值

``` python
x, y = 10, "hello"
```

非常常用（相当于解包）。

### 常见混淆点

#### is 和 == 的区别

``` python
a = [1, 2, 3]
b = [1, 2, 3]
print(a == b)      # True  （值相等）
print(a is b)      # False （不是同一个对象）

x = 256
y = 256
print(x is y)      # 通常 True  （小整数缓存）

x = 257
y = 257
print(x is y)      # 通常 False （大整数不一定缓存）
```

#### 字符串和列表的 + 和 \* 操作

``` python
"ab" + "cd"     # "abcd"
"ha" * 3        # "hahaha"

[1, 2] + [3, 4] # [1, 2, 3, 4]
[0] * 5         # [0, 0, 0, 0, 0]   ← 非常常用
```

#### 链式比较的优先级

``` python
## 这三个是等价的
1 < x < 10
x > 1 and x < 10
1 < x and x < 10
```

### 实战示例

``` python
## 练习1：类型转换与运算
a = input("输入一个整数：")
a = int(a)
print(f"{a} 的平方是 {a**2}，开方约 {a**0.5:.3f}")#保留三位小数

## 练习2：多元赋值 + 链式比较
x, y, z = 5, 12, 8
if 0 < x < y < z < 100:
    print("都在 (0, 100) 区间内且递增")
```

**输出示例**：

``` plaintext
输入一个整数：4
4 的平方是 16，开方约 2.000
都在 (0, 100) 区间内且递增
```
