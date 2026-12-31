---
title: "启动anemll和webUI"
pubDate: 2026-02-12T19:27:18+08:00
updatedDate: 2026-04-04T00:16:32+08:00
description: "首先使用anemll server加载api： 弹出端口 8000 开启成功 默认配置下会自动连接到anemll的server 到此启动成功网页将在http://localhost:8080/开..."
tags: ["AI"]
draft: false
---
## 开启已配置成功的anemll环境

## 进入目录

```bash
cd /Users/qzchai/anemll/Anemll
```

## 开启anemll虚拟环境

```bash
source env-anemll/bin/activate
```

## 加载模型（CLI）

```bash
python chat_full.py --meta ./meta.yaml
```

## 加载模型（WebUI）

首先使用anemll server加载api：

```bash
cd anemll-server
python server.py
```

弹出端口 8000 开启成功

## 使用openwebUI连接，直接运行

```bash
open-webui serve
```

默认配置下会自动连接到anemll的server

到此启动成功网页将在[http://localhost:8080/开启](http://localhost:8080/%E5%BC%80%E5%90%AF)

## 切换模型

编辑***anemll server***下的***server.py***

```bash
MODEL_DIR = "/Users/qzchai/anemll/Anemll/xxx"
```

修改你的模型的目录

- 举例1

```bash
MODEL_DIR = "/Users/qzchai/anemll/Anemll/anemll-Qwen-Qwen3-1.7B-ctx2048_0.3.5"
```

- 举例2

```bash
MODEL_DIR = "/Users/qzchai/anemll/Anemll/anemll-google-gemma-3-1b-it-ctx4096_0.3.5"
```

## 下载新的模型

[https://huggingface.co/anemll](https://huggingface.co/anemll)

### anemll对环境有特殊要求

[link](https://dr34mch41.github.io/2008/09/25/Me/)
