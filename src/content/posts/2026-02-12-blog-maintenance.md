---
title: "本blog的维护笔记"
pubDate: 2026-02-12T19:42:24+08:00
updatedDate: 2026-04-04T00:16:32+08:00
description: "清除缓存并生成新页面 部署页面 本地服务器 新建文档 创建一个名为 xxx 的文档，用实际名称替代 xxx 。 配置示例"
tags:
  - "dev-blog"
---

### 清除缓存并生成新页面

``` bash
hexo clean && hexo generate
```

### 部署页面

``` bash
hexo deploy -g
```

### 本地服务器

``` bash
hexo server
```

### 新建文档

``` bash
hexo new xxx
```

创建一个名为 `xxx` 的文档，用实际名称替代 `xxx`。

### 配置示例

``` yaml
url: https://dr34mch41.github.io/
deploy:
    type: git
    repo: https://github.com/dr34mch41/dr34mch41.github.io.git
    branch: main
```
