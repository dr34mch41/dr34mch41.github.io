---
title: "python-ctk学习笔记"
pubDate: 2026-02-14T18:01:37+08:00
updatedDate: 2026-04-04T00:16:32+08:00
description: "参考自 官方文档 . 视频教程yt 创建窗口和自定义按键 创建基础应用 自定义窗口 自定义按钮 按下按钮后回调，设置按钮外观 ctk.CTk"
tags:
  - "ctk"
---

参考自[官方文档](https://customtkinter.tomschimansky.com/). [视频教程yt](https://www.youtube.com/watch?v=Y01r643ckfI)

## 创建窗口和自定义按键

### 创建基础应用

``` python
import customtkinter

app = customtkinter.CTk()
app.mainloop()
```

### 自定义窗口

``` python
import customtkinter

#创建函数 回调
def button_callback():
    #在控制台返回信息
    print("button pressed")

#设置背景颜色跟随系统
customtkinter.set_appearance_mode("system")
#设置主题颜色（默认blue）
customtkinter.set_default_color_theme("green")

#创建窗口 app是窗口对象，CTk()是创建窗口的方法
app = customtkinter.CTk()
app.title("my app")#标题
app.geometry("400x150")#窗口大小

## 创建按键
button = customtkinter.CTkButton(app, text="my button", command=button_callback)
button.grid(row=0, column=0, padx=20, pady=20)

app.mainloop()
```

![图片](/images/legacy/pyctk1-1.png "1")

### 自定义按钮

按下按钮后回调，设置按钮外观

``` python
import customtkinter as ctk     # 偷懒python的写法

## 接收到信号后将会执行以下指令
def btn1_callback():
    print("确认 pressed")
def btn2_callback():
    print("下载 pressed")
def btn3_callback():
    print("取消 pressed")

## 设置整体外观
ctk.set_appearance_mode("system")
ctk.set_default_color_theme("green")

## 创建
app = ctk.CTk() 

app.title("my app")
app.geometry("400x150")

## 这是根据app设定决定的按键外观
btn1 = ctk.CTkButton(app, text="确定", command=btn1_callback)
btn1.grid(row=0, column=0, padx=20, pady=20)

## 这是根据参数自定义外观的按钮
btn2 = ctk.CTkButton(
    app,
    command=btn2_callback,
    text="下载",
    #颜色
    fg_color="#eba01f",
    hover_color="#fd9738",
    #圆角
    corner_radius=12,
    #长宽
    width=160,
    height=40,
    #字体 字号
    font=("微软雅黑", 14, "bold"),
    #嵌入图片 并排位
    #image=ctk.CTkImage(down_icon, size=(20,20)),
    #compound="left"
)
#设置按键位置
btn2.grid(row=0, column=1, padx=20, pady=20)

btn3 = ctk.CTkButton(
    app,
    command=btn3_callback,
    text="取消",
    #设置按键镂空
    fg_color="transparent",
    #设置边框
    border_width=2,
    #设置边框颜色
    border_color="#ff6b6b",
    #文字颜色
    text_color="#ff6b6b",
    #鼠标悬停时显示的颜色
    hover_color="#ff8787",
    #圆角
    corner_radius=10
)
btn3.grid(row=1, column=0, padx=20, pady=20)

app.mainloop()
```

`ctk.CTkButton()`中设置的按键的外观不受app外观的影响，不设置择默认使用app外观

![gif](/images/legacy/pyctk1-2.gif)
