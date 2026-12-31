---
title: "Python + CTK 环境调试"
pubDate: 2026-02-13T10:20:41+08:00
updatedDate: 2026-04-04T00:16:32+08:00
description: "测试代码 保存为 test.py ： 打包成为可执行文件 使用 PyInstaller 最简单尝试（目录版，调试用） 选项 说明 --win"
tags:
  - "ctk"
---

## 测试代码

保存为 `test.py`：

``` python
import customtkinter as ctk

ctk.set_appearance_mode("System")  # "System" / "Light" / "Dark"
ctk.set_default_color_theme("blue")  # "blue" / "dark-blue" / "green"

app = ctk.CTk()
app.geometry("400x300")
app.title("CustomTkinter 测试")

label = ctk.CTkLabel(app, text="Hello macOS！", font=("Arial", 24))
label.pack(pady=40)

button = ctk.CTkButton(app, text="点击我", command=lambda: label.configure(text="你点我了！"))
button.pack(pady=20)

app.mainloop()
```

![testing](/images/legacy/pyctktest.png)

## 打包成为可执行文件

使用 PyInstaller

### 最简单尝试（目录版，调试用）

``` bash
pyinstaller --windowed \
        --name "我的工具" \
        --icon "app.icns" \
        main.py
```

| 选项         | 说明                                       |
|--------------|--------------------------------------------|
| `--windowed` | macOS GUI 程序专用（等同于 `--noconsole`） |

**生成结果**：`dist/我的工具.app`（可直接双击运行）

### 推荐方案（单文件 + 干净）

``` bash
pyinstaller --onefile --windowed \
    --name "MyTool" \
    --add-data "$(python3 -c 'import customtkinter; print(customtkinter.__path__[0])'):customtkinter" \
    --hidden-import customtkinter \
    --hidden-import tkinter \
    --icon "app.icns" \
    --clean \
    main.py
```

**关键选项说明**：

| 选项 | 说明 |
|----|----|
| `--onefile` | 生成单个可执行文件（macOS 会生成 .app 包结构） |
| `--add-data` | 显式加入 customtkinter 资源（字体、主题 JSON），防止界面崩坏 |
| `--hidden-import` | 强制包含 tkinter 和 customtkinter（分析器可能漏掉） |

### 如果有额外资源文件（图片、json、字体等）

``` bash
pyinstaller --onefile --windowed \
    --add-data "images:images" \
    --add-data "themes:themes" \
    --add-data "$(python3 -c 'import customtkinter; print(customtkinter.__path__[0])'):customtkinter" \
    --hidden-import customtkinter \
    --hidden-import PIL._tkinter_finder \   # 如果用了 Pillow 显示图片
    main.py
```

## macOS 常见问题

| 问题 | 现象 | 解决方法 |
|----|----|----|
| 双击 .app 闪退 / 无反应 | Finder 启动崩溃，Terminal 运行正常 | 添加 `--windowed --osx-bundle-identifier "com.yourname.mytool"`，检查 Python 是否为 Homebrew 安装 |
| 界面丑 / 无圆角 / 主题丢失 | 打包后变回原生 tk 丑陋风格 | 加 `--add-data` 把 customtkinter 整个目录加进去 |
| （ModuleNotFoundError） | 运行时报 tkinter 或 customtkinter 找不到 | 加 `--hidden-import tkinter --hidden-import customtkinter` |
| 图标不生效 | .icns 不显示 | 图标文件必须是 .icns 格式，用 Preview.app 转换 |
| 体积过大 | 包含了很多无用依赖 | 用 `--exclude-module` 排除不用的模块（如 matplotlib、numpy 等） |
| Gatekeeper 阻止运行 | “来自身份不明的开发者” | 自签名：`codesign --force --deep --sign - dist/MyTool.app` |
