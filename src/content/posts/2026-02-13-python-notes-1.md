---
title: "python基础学习笔记"
pubDate: 2026-02-13T10:54:17+08:00
updatedDate: 2026-04-05T08:39:47+08:00
description: "输入输出（CLI Mode） 输入 输出 运行结果： 样例 输出结果："
tags:
  - "python"
---

### 输入输出（CLI Mode）

#### 输入

``` python
## Python 3
name = input("请输入你的名字：")         # 返回字符串
age = input("请输入年龄：")              # 也是字符串
age = int(input("请输入年龄："))         # 转成整数（最常见用法）
score = float(input("请输入成绩："))     # 转成浮点数
```

#### 输出

``` python
## Python
print("Hello, World!")          # 最基本
print(42)                       # 直接打印数字
print("年龄:", 25)              # 自动加空格
print("年龄:", 25, "岁")        # 多个参数
print("得分", 89, sep=" = ")   # 自定义分隔符
print("第一行", end="")         # 不换行
print("接在后面")               # 就会接在上一行
```

**运行结果：**

``` bash
Hello, World!
42
年龄: 25
年龄: 25 岁
得分 = 89
第一行接在后面
```

#### 样例

``` python
name = input("What is your name? ")
age = int(input("What is your age? "))
print("hello", name, "!")
print("you will be", age + 1, "years old next year.")
a = int(input("Enter a number: "))
b = int(input("Enter another number: "))
print("The sum of", a, "and", b, "is", a + b)
```

**输出结果：**

``` bash
What is your name? chai
What is your age? 1
hello chai !
you will be 2 years old next year.
Enter a number: 1
Enter another number: 1
The sum of 1 and 1 is 2
```
