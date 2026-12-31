---
title: "python基础学习笔记4"
pubDate: 2026-02-13T16:20:25+08:00
updatedDate: 2026-04-05T08:39:44+08:00
description: "这两份代码做的是完全相同的一件事 样例： 把列表（或任何可迭代的东西）lst 里面的每一个元素，依次取出来，暂时命名为 x，然后对这个 x 做你想做的事情（这里是打印它）。 样例： 这是 Pyt..."
tags: ["python"]
draft: false
---
## 循环

## while

```cpp
// C/C++ 风格
int i = 0;
while (i < 10) {
    printf("%d\n", i);
    i++;
}
```

```python
# Python
i = 0
while i < 10:
    print(i)
    i += 1
```

这两份代码做的是完全相同的一件事  
样例：

```python
n = input("请输入正整数：")
while not n.isdigit() or int(n) <= 0:
    print("输入有误，请重新输入")
    n = input("请输入正整数：")
n = int(n)
```

## for in

```python
for x in lst:
    print(x)
```

把列表（或任何可迭代的东西）lst 里面的每一个元素，依次取出来，暂时命名为 x，然后对这个 x 做你想做的事情（这里是打印它）。  
样例：

```python
# 例子1：数字列表
numbers = [10, 20, 30, 40]
for num in numbers:
    print(num * 2)          # 20 40 60 80

# 例子2：字符串（字符串也是可迭代的）
for char in "Python":
    print(char)             # 逐个字符打印：P y t h o n

# 例子3：列表里放各种类型
mixed = [1, "hello", 3.14, True]
for item in mixed:
    print(item)             # 1  hello  3.14  True

# 例子4：什么都不做，只是遍历（常见于"清空"或"计数"）
count = 0
for _ in lst:              # _ 表示"我不在乎这个元素是什么"
    count += 1
print("列表里有", count, "个元素")
```

## for in range

这是 Python 写”计数循环”最常用的方式

```python
# C/C++
for(int i = 0; i < 10; i++) { ... }

# Python 写法（最常见三种）
for i in range(10):          # 0,1,2,...,9
    print(i)

for i in range(5, 10):       # 5,6,7,8,9
    print(i)

for i in range(0, 10, 2):    # 0,2,4,6,8   步长=2
    print(i)

for i in range(10, 0, -1):   # 10,9,8,...,1   倒序
    print(i)
```

## 常用写法

| 想实现的效果 | 推荐写法 | 说明 / 对比 C/C++ |
| --- | --- | --- |
| 循环 n 次（从 0 开始） | `for i in range(n):` | 相当于 `for(int i=0; i<n; i++)` |
| 从 1 到 n（包含 n） | `for i in range(1, n+1):` | 很常见，尤其处理 1-based 索引 |
| 倒序 n → 1 | `for i in range(n, 0, -1):` | 相当于 `for(int i=n; i>=1; i--)` |
| 每隔 k 个数 | `for i in range(0, n, k):` | 步长 k |
| 同时遍历索引和元素 | `for i, v in enumerate(lst):` | 相当于带下标的循环（很常用） |
| 同时遍历两个列表 | `for a, b in zip(list1, list2):` | 相当于最短的那个列表结束就停止 |
| 遍历字典 | `for k in d:` 或 `for k,v in d.items():` | 默认只遍历 key；用 `.items()` 拿键值对 |

```python
# 1. 带索引遍历（超级常用）
names = ["Alice", "Bob", "Carol"]
for i, name in enumerate(names, start=1):   # start=1 从1开始编号
    print(f"{i}. {name}")

# 2. 同时遍历多个序列
ids = [101, 102, 103]
scores = [88, 92, 75]
for id_, score in zip(ids, scores):
    print(f"学号 {id_} 得分 {score}")

# 3. 倒序遍历列表（两种常用写法）
for x in reversed(lst):           # 方法1：推荐
    ...

for i in range(len(lst)-1, -1, -1):
    x = lst[i]
    ...
```

## 练习

```python
# 练习1：九九乘法表（经典）
for i in range(1, 10):
    for j in range(1, i+1):
        print(f"{j}×{i}={i*j:2d}", end="  ")
    print()

# 练习2：统计输入的正数个数（while + for 都可以）
count = 0
while True:
    s = input("输入数字（q 退出）：")
    if s == 'q':
        break
    if s.isdigit():
        count += 1
print(f"你输入了 {count} 个正整数")
```

输出

```bash
1×1= 1  
1×2= 2  2×2= 4  
1×3= 3  2×3= 6  3×3= 9  
1×4= 4  2×4= 8  3×4=12  4×4=16  
1×5= 5  2×5=10  3×5=15  4×5=20  5×5=25  
1×6= 6  2×6=12  3×6=18  4×6=24  5×6=30  6×6=36  
1×7= 7  2×7=14  3×7=21  4×7=28  5×7=35  6×7=42  7×7=49  
1×8= 8  2×8=16  3×8=24  4×8=32  5×8=40  6×8=48  7×8=56  8×8=64  
1×9= 9  2×9=18  3×9=27  4×9=36  5×9=45  6×9=54  7×9=63  8×9=72  9×9=81  
输入数字（q 退出）：1
输入数字（q 退出）：2
输入数字（q 退出）：3
输入数字（q 退出）：4
输入数字（q 退出）：5
输入数字（q 退出）：1.1
输入数字（q 退出）：q
你输入了 5 个正整数
```
