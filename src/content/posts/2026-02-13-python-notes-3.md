---
title: "python基础学习笔记3"
pubDate: 2026-02-13T12:39:54+08:00
updatedDate: 2026-04-05T08:39:45+08:00
description: "if / elif / else 基本规则 条件后面一定要写冒号 : 条件不需要写小括号（写也合法，但几乎没人写） 代码块靠缩进（通常 4 "
tags:
  - "python"
---

## if / elif / else

``` python
## exam1
if age >= 18:
    print("成人")
else:
    print("未成年")

## exam2
score = int(input("请输入分数（0-100）："))
if score >= 90:
    print("优秀")
elif score >= 80:
    print("良好")
elif score >= 60:
    print("及格")
else:
    print("不及格")
## elif 的数量没有限制，相当于 C/C++ 的 else if 链

## exam3
if user and user.is_active:
    # 如果 user 为 None 或 False，就不会去访问 .is_active
    print("用户在线")
```

### 基本规则

- 条件后面一定要写冒号 `:`
- 条件不需要写小括号（写也合法，但几乎没人写）
- 代码块靠缩进（通常 4 个空格）来界定范围
- 没有 `{}`，所以缩进错误会直接报错（`IndentationError`）

### 比较运算符

| 运算符   | 含义               | 示例               | C/C++ 是否相同 |
|----------|--------------------|--------------------|----------------|
| `==`     | 相等               | `x == 5`           | 相同           |
| `!=`     | 不相等             | `x != "hello"`     | 相同           |
| `> / >=` | 大于 / 大于等于    | `age >= 18`        | 相同           |
| `< / <=` | 小于 / 小于等于    | `score < 60`       | 相同           |
| `is`     | 同一个对象（身份） | `x is None`        | 无直接对应     |
| `is not` | 不是同一个对象     | `x is not y`       | 无直接对应     |
| `in`     | 成员包含           | `"a" in "apple"`   | 无直接对应     |
| `not in` | 不包含             | `5 not in [1,2,3]` | 无直接对应     |

### 常见写法 & 容易踩的坑

| 场景 | 推荐写法（Python 风格） | 不推荐 / 容易错的写法 | 说明 |
|----|----|----|----|
| 判断是否为空 | `if not name:` | `if name == "":` | 更 Pythonic，适用于 str/list/tuple/dict 等 |
| 判断 None | `if result is None:` | `if result == None:` | 用 `is` 更安全（虽然很多时候 `==` 也行） |
| 多条件优先级 | `if a>0 and b>0 or c>0:` | — | `and`优先级高于`or`，和 C 一样 |
| 链式比较 | `if 0<x<100:` | `if x>0 and x<100:` | 链式更简洁可读 |
| 否定复杂条件 | `if not ( age>=18 and has_ticket):` | — | `not` 作用于整个括号 |
| 条件中包含 in / not in | `if "error" in message.lower():` | — | 非常常用，尤其处理字符串和列表 |
