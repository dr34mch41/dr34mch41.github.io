---
title: "Python + CTK 开发环境安装"
pubDate: 2026-02-13T10:09:29+08:00
updatedDate: 2026-04-04T00:16:32+08:00
description: "截止文章发布时最新 假设目录为 pyctk，虚拟环境名称也是 pyctk。 注意： 每次打开新终端都需要执行激活命令。 在激活的虚拟环境里执行："
tags: ["ctk"]
draft: false
---
## 安装最新 Python（带 tk 支持）

```bash
brew install python@3.12 tkinter
```

> 截止文章发布时最新

## 创建目录和虚拟环境

假设目录为 `pyctk`，虚拟环境名称也是 `pyctk`。

## 创建虚拟环境

```bash
python3 -m venv pyctk
```

## 激活虚拟环境

```bash
source pyctk/bin/activate
```

> **注意：** 每次打开新终端都需要执行激活命令。

## 安装 CustomTkinter

在激活的虚拟环境里执行：

```bash
# 先升级工具链，避免兼容问题
pip install --upgrade pip setuptools wheel

# 安装 CustomTkinter（推荐直接安装最新版）
pip install customtkinter --upgrade
```

## 安装pyinstaller

```bash
pip install pyinstaller
```
