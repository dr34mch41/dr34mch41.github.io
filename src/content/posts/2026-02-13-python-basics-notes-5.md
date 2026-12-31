---
title: "python基础学习笔记5"
pubDate: 2026-02-13T18:11:05+08:00
updatedDate: 2026-04-05T08:39:42+08:00
description: "输出如下 切片语法：lst[start:end:step] - start 默认 0 - end 默认到最后（不包含 end） - step 默认 1 += 和 + 的区别（+= 修改原地，+..."
tags: ["python"]
draft: false
---
## 列表

```python
# 空列表
lst = []
lst = list()

# 直接写内容（最常用）
scores = [85, 92, 78, 95]
names = ["Alice", "Bob", "Carol"]
mixed = [1, "hello", 3.14, True, [10, 20]]   # 可以放不同类型，甚至嵌套列表

# 从其他可迭代对象创建
chars = list("python")          # ['p', 'y', 't', 'h', 'o', 'n']
zeros = [0] * 10                # [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
```

## 访问 & 修改

```python
scores = [85, 92, 78, 95, 60]

# 取值
print(scores[0])     # 85
print(scores[-1])    # 60     ← 负数索引从右往左数，-1 是最后一个
print(scores[-2])    # 95

# 修改
scores[0] = 88
scores[-1] = 100

# 越界会报错（不像 C/C++ 可能段错误或未定义行为）
# scores[100]   # IndexError: list index out of range

#也可以直接在末尾添加
list1 = ['Google', 'Runoob', 'Taobao']
list1.append('Baidu')
print ("更新后的列表 : ", list1)
#更新后的列表 :  ['Google', 'Runoob', 'Taobao', 'Baidu']

#删除列表元素

list = ['Google', 'Runoob', 1997, 2000]
print ("原始列表 : ", list)
del list[2]
print ("删除第三个元素 : ", list)
```

## 列表操作

| Python 表达式 | 结果 | 描述 |
| --- | --- | --- |
| `len([1, 2, 3])` | `3` | 长度 |
| `[1, 2, 3] + [4, 5, 6]` | `[1, 2, 3, 4, 5, 6]` | 组合 |
| `['Hi!'] * 2` | `['Hi!', 'Hi!']` | 重复 |
| `3 in [1, 2, 3]` | `True` | 元素是否存在于列表中 |
| `for x in [1, 2, 3]: print(x, end=" ")` | `1 2 3` | 迭代 |

## 嵌套列表

```bash
>>> a = ['a', 'b', 'c']
>>> n = [1, 2, 3]
>>> x = [a, n]
>>> x
[['a', 'b', 'c'], [1, 2, 3]]
>>> x[0]
['a', 'b', 'c']
>>> x[0][1]
'b'
```

## 列表比较

```python
# 导入 operator 模块
import operator

a = [1, 2]
b = [2, 3]
c = [2, 3]
print("operator.eq(a,b): ", operator.eq(a,b))
print("operator.eq(c,b): ", operator.eq(c,b))
```

输出如下

```bash
operator.eq(a,b):  False
operator.eq(c,b):  True
```

## 列表函数

| 方法 | 描述 |
| --- | --- |
| `len(list)` | 列表元素个数 |
| `max(list)` | 返回列表元素最大值 |
| `min(list)` | 返回列表元素最小值 |
| `list(seq)` | 将元组转换为列表 |
| `list.append(obj)` | 在列表末尾添加新的对象 |
| `list.count(obj)` | 统计某个元素在列表中出现的次数 |
| `list.extend(seq)` | 在列表末尾一次性追加另一个序列中的多个值 |
| `list.index(obj)` | 从列表中找出某个值第一个匹配项的索引位置 |
| `list.insert(index, obj)` | 将对象插入列表 |
| `list.pop([index=-1])` | 移除列表中的一个元素（默认最后一个），并返回该元素的值 |
| `list.remove(obj)` | 移除列表中某个值的第一个匹配项 |
| `list.reverse()` | 反向列表中元素 |
| `list.sort(key=None, reverse=False)` | 对原列表进行排序 |
| `list.clear()` | 清空列表 |
| `list.copy()` | 复制列表 |

## 列表常用操作

| 操作 | 写法 | 说明/C++ vector 对应 | 修改原列表 |
| --- | --- | --- | --- |
| 追加元素 | `lst.append(x)` | `push_back()` | 是 |
| 插入元素 | `lst.insert(idx, x)` | `insert()` | 是 |
| 扩展（加多个元素） | `lst.extend(iterable)`   `lst += other` | `insert(end, begin, end)` 或 `+=` | 是 |
| 删除指定位置 | `del lst[idx]`   `lst.pop(idx)` | `erase()` | 是 |
| 删除最后一个并返回 | `x = lst.pop()` | `pop_back()` 并返回 | 是 |
| 删除第一个匹配 | `lst.remove(value)` | `find() + erase()` | 是 |
| 清空 | `lst.clear()` | `clear()` | 是 |
| 查找索引 | `lst.index(value)` | `find() → distance()` | 否 |
| 计数 | `lst.count(value)` | `count()` | 否 |
| 排序（就地） | `lst.sort()`   `lst.sort(reverse=True)` | `std::sort()` | 是 |
| 排序（返回新列表） | `sorted(lst)` | 创建副本后排序 | 否 |
| 反转（就地） | `lst.reverse()` | `std::reverse()` | 是 |
| 长度 | `len(lst)` | `size()` | 否 |

## 切片

切片语法：`lst[start:end:step]`

- start 默认 0
- end 默认到最后（不包含 end）
- step 默认 1

```python
nums = [0,1,2,3,4,5,6,7,8,9]

print(nums[2:6])      # [2,3,4,5]
print(nums[:4])       # [0,1,2,3]     ← 从头开始
print(nums[5:])       # [5,6,7,8,9]   ← 到最后
print(nums[::2])      # [0,2,4,6,8]   ← 隔一个数字
print(nums[1::2])     # [1,3,5,7,9]
print(nums[::-1])     # [9,8,7,6,5,4,3,2,1,0]  ← 倒序（最常用技巧）
print(nums[7:2:-1])   # [7,6,5,4,3]   ← 从 7 到 3（不包含 2）
```

## 易错

+= 和 + 的区别（+= 修改原地，+ 创建新对象）

```python
a = [1,2]
b = a
a += [3]      # a 被修改，b 也跟着变
print(b)      # [1,2,3]

a = a + [4]   # a 变成新对象，b 不变
print(b)      # 还是 [1,2,3]
```

重复引用同一个列表

```python
# 错误写法（非常常见）
row = [0] * 3           # [0,0,0]
matrix = [row] * 3      # 三个元素指向同一个 row！

matrix[0][0] = 999
print(matrix)           # [[999,0,0], [999,0,0], [999,0,0]]  ← 全变了！

# 正确写法
matrix = [[0] * 3 for _ in range(3)]   # 列表推导式，每次创建新列表
```

## 练习

```python
# 练习1：去重并排序
scores = [85, 92, 78, 85, 95, 92, 60]
unique_sorted = sorted(set(scores), reverse=True)
print("去重后降序：", unique_sorted)

# 练习2：二维列表（学生成绩表）
students = [
    ["Alice", 88, 92],
    ["Bob",   76, 85],
    ["Carol", 95, 90]
]

for name, math, eng in students:
    total = math + eng
    print(f"{name:6} 总分 {total:3} 平均 {total/2:5.1f}")
```
