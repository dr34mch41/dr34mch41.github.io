# `dr34mch41的部落阁` 重构交付文档（Hermes 上线手册）

> 本文件供 **Hermes** 接手完成最终推送、GitHub Pages 切换与线上验收。
> 当前所有改动均仅提交在**本地分支 `refactor/vista-aero-blog`**，**未推送到远端、未改动 `main` 分支、未修改线上 GitHub Pages 配置**。

---

## 一、项目摘要与本地分支状态

- **本地仓库路径**：`/home/qzchai/Documents/agy/dr34mch41.github.io`
- **GitHub 目标仓库**：`dr34mch41/dr34mch41.github.io`（`https://dr34mch41.github.io/`，无自定义域名 `CNAME`）
- **当前分支结构（仅本地）**：
  - `main`（未改动，停留在原 Hexo 静态提交 `40d8395`）
  - `backup/legacy-hexo`（旧版 Hexo 静态产物备份分支，与原 `main` 指向同一提交 `40d8395`）
  - `refactor/vista-aero-blog`（**本轮完整重构代码提交分支**）

### 技术栈选型（已拍板并实现）

| 模块 | 选型 | 说明 |
| :--- | :--- | :--- |
| 静态站点框架 | **Astro 5** (`^5.7.0`) | Content Layer API + 强类型 Zod Schema + Shiki (`tokyo-night`) 语法高亮 + 极速静态构建 |
| 样式体系 | **Tailwind CSS v4** + 定制 CSS Token | 默认 **方案 D2（纯黑熏黑极客风 · Carbon & Smoked Obsidian）**，内置一键切换 **方案 B（WinXP / IE6 经典浅色）**（`localStorage` 持久化） |
| 订阅与 SEO | `@astrojs/rss` + `@astrojs/sitemap` | 自动生成 `/rss.xml`、`/sitemap-index.xml`、Canonical 与 OpenGraph Meta |
| 在线编辑后台 | **Sveltia CMS**（部署在 `/admin`） | 纯静态托管，支持 GitHub Fine-grained PAT（立即可用）或 Cloudflare Workers OAuth |
| 自动部署 | **GitHub Actions** (`withastro/action@v3` + `actions/deploy-pages@v4`) | 推送 `main` 或通过 `/admin` 发布文章后自动构建并部署到 GitHub Pages |

### 内容迁移范围

- **已迁移 12 篇真实技术文章**（`src/content/posts/`，已修复旧版 Hexo 目录编码乱码为规范英文 slug，并无损提取标题、代码块语言、表格、链接、图片与日期）：
  - `2026-02-26-dell-g7-install-macos.md`（标记 `badge: "NEW"`）
  - `2026-02-15-python-ctk-notes-2.md`
  - `2026-02-14-python-ctk-notes-1.md`（含 `/images/pyctk1-1.png`、`/images/pyctk1-2.gif`）
  - `2026-02-13-python-basics-notes-1.md` ~ `5.md`
  - `2026-02-13-python-ctk-env-debug.md`（含 `/images/pyctktest.png`）
  - `2026-02-13-python-ctk-env-setup.md`
  - `2026-02-12-blog-maintenance-notes.md`
  - `2026-02-12-launch-anemll-and-webui.md`
- **已迁移独立页面**：`src/content/pages/about.md`（原 `About Me`，保留邮箱、Mac 环境清单及 Team 链接）
- **已迁移 3 张真实用户配图**：`public/images/pyctktest.png`、`public/images/pyctk1-1.png`、`public/images/pyctk1-2.gif`
- **已按用户要求跳过**：6 篇空白/测试文章（`1970/01/01/test`、`test1`、`test2`、`test3`、`test-1`、`Dell-G7安装macOS-1`），以及 NexT 主题自带默认图标。

### 本地已完成验证

- `npm run check`（`astro check`）：**0 errors, 0 warnings, 0 hints**
- `npm run build`：生成 **22 个静态页面**（含 12 篇文章、5 个标签页、归档页、关于页、404、`rss.xml`、`sitemap-index.xml`、`/admin/`）
- 无头 Chromium 实际渲染验收：已核验桌面端首页（`1440×900`）、文章阅读页（`1440×1200`，含 Shiki 代码块、目录 TOC 与配图）、移动端首页（`390×844`）与关于页。

---

## 二、目录与关键文件索引

```text
dr34mch41.github.io/
├── .github/workflows/deploy.yml   # GitHub Pages 自动构建部署工作流
├── astro.config.mjs               # Astro 5 配置（site, sitemap, tailwind, shiki）
├── package.json                   # 依赖与脚本 (dev / build / preview / check)
├── DELIVERY.md                    # 本交付文档
├── public/
│   ├── favicon.svg                # 熏黑翡翠 `>_` 图标
│   ├── admin/
│   │   ├── index.html             # Sveltia CMS 入口页面 (/admin)
│   │   └── config.yml             # GitHub 后端、文章/页面/站点配置与图库路径
│   └── images/
│       ├── pyctktest.png
│       ├── pyctk1-1.png
│       ├── pyctk1-2.gif
│       └── uploads/.gitkeep       # /admin 拖拽上传图片默认存放目录
└── src/
    ├── content.config.ts          # Astro Content Collections Zod 校验
    ├── content/
    │   ├── posts/*.md             # 12 篇迁移后的 Markdown 技术文章
    │   └── pages/about.md         # 关于我页面
    ├── data/site.json             # 站名/副标题/公告/AUDIO.DEC 歌单/徽章/链接（可在 /admin 编辑）
    ├── styles/global.css          # D2 纯黑熏黑玻璃 + IE6 经典浅色双皮肤样式
    ├── utils/posts.ts             # 文章排序、slug、阅读时长与标签统计工具
    ├── layouts/VistaLayout.astro  # 熏黑玻璃外壳、地址栏、Unix 标签页、任务栏与换肤器
    ├── components/
    │   ├── ExplorerSidebar.astro  # 左侧 DIRECTORY 目录树、AUDIO.DEC 示波器挂件、状态面板
    │   ├── ArticleTocSidebar.astro# 文章页左侧 OUTLINE 目录（TOC）与上下篇
    │   └── RetroBadges.astro      # 底部等宽极客徽章与 RSS 入口
    └── pages/
        ├── index.astro            # 首页（含实时关键词检索与标签筛选）
        ├── posts/[slug].astro     # 文章详情页（含复制代码、图片灯箱、/admin 直达编辑）
        ├── archives/index.astro   # 时间轴归档页
        ├── tags/index.astro       # 标签目录页
        ├── tags/[tag].astro       # 单标签筛选页
        ├── about.astro            # 关于我页面
        ├── rss.xml.js             # RSS 2.0 订阅源
        └── 404.astro              # 复古 IE7 404 诊断页
```

---

## 三、Hermes 自动化上线步骤（按序执行）

### Step 1：确认账号与本地构建

```bash
cd /home/qzchai/Documents/agy/dr34mch41.github.io
gh auth status   # 确认当前活跃账号为 dr34mch41（含 repo / workflow 权限）
npm ci && npm run check && npm run build
```

### Step 2：推送旧版备份分支到远端

```bash
git push -u origin backup/legacy-hexo
```

### Step 3：快进合并 `refactor/vista-aero-blog` 到 `main` 并推送

```bash
git checkout main
git merge --ff-only refactor/vista-aero-blog
git push origin main
```

### Step 4：切换 GitHub Pages 部署模式为 GitHub Actions (`workflow`)

> 旧站点原本是 `build_type: "legacy"`（直接读 `main` 根目录）。必须切换为 `workflow`，否则 GitHub Pages 会把源码根目录当作静态页展示。

```bash
gh api -X PUT repos/dr34mch41/dr34mch41.github.io/pages -f build_type=workflow
```

确认返回结果中包含 `"build_type": "workflow"`。

### Step 5：触发/监控首次自动部署

推送 `main` 后通常会自动触发 workflow；如因 Step 4 在推送之后执行而未自动部署，可手动触发一次：

```bash
gh workflow run deploy.yml
gh run list --workflow=deploy.yml --limit 3
gh run watch   # 等待最新运行变为 completed / success
```

### Step 6：线上验收清单

部署完成后逐项检查：

- [ ] `https://dr34mch41.github.io/` 正常显示 D2 纯黑熏黑玻璃首页与 12 篇文章列表（`DATE | TITLE | TAG | TYPE`）
- [ ] 点击「THEME: OBSIDIAN_DARK [SWITCH TO IE6]」能正常切换并刷新后保持记忆
- [ ] 搜索框与标签筛选按钮实时生效
- [ ] 打开 `https://dr34mch41.github.io/posts/2026-02-13-python-ctk-env-debug/` 检查 Shiki 代码高亮、复制代码按钮、TOC 目录与 `/images/pyctktest.png` 配图
- [ ] 打开 `https://dr34mch41.github.io/posts/2026-02-14-python-ctk-notes-1/` 检查 `/images/pyctk1-1.png` 与 `/images/pyctk1-2.gif`
- [ ] 打开 `/archives/`、`/tags/`、`/about/`、`/rss.xml`、`/sitemap-index.xml` 与不存在路径（确认展示复古 404）
- [ ] 打开 `https://dr34mch41.github.io/admin/` 确认 Sveltia CMS 登录界面正常加载
- [ ] 移动端宽度（约 390px）下无横向溢出、导航标签可横向滑动

---

## 四、`/admin`（Sveltia CMS）登录与使用指南

### 方案 A：GitHub Fine-grained PAT（零外部服务，立即可用）

1. 登录 GitHub（`dr34mch41`）→ **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**。
2. **Repository access** 选择 **Only select repositories → `dr34mch41/dr34mch41.github.io`**。
3. **Permissions → Repository permissions → Contents** 设置为 **Read and write**。
4. 打开 `https://dr34mch41.github.io/admin/`，选择 **Sign in with Token** 并粘贴生成的 Token（仅保存在你的浏览器本地）。
5. 之后可在网页里直接：
   - 新建/编辑/删除 **博客文章**（Markdown + 拖拽上传图片到 `public/images/uploads/`）
   - 编辑 **关于我** 页面
   - 修改 **全局配置与公告**（`src/data/site.json`，含 `$ motd:` 公告文案、`AUDIO.DEC` 歌单、底部徽章与外链）
   - 点击「发布」后会自动 Commit 到 `main`，GitHub Actions 约 30–60 秒后自动更新线上博客。

### 方案 B（可选）：Cloudflare Workers GitHub OAuth 一键登录

如果后续希望在任意新设备上免输 Token、直接点「Sign in with GitHub」：

1. 使用官方仓库模板 `sveltia/sveltia-cms-auth` 部署到 Cloudflare Workers（免费额度充足）。
2. 在 GitHub 创建一个 OAuth App，将回调地址指向该 Worker URL，并在 Worker 环境变量中填入 `GITHUB_CLIENT_ID`、`GITHUB_CLIENT_SECRET` 和 `ALLOWED_DOMAINS=dr34mch41.github.io`。
3. 在 `public/admin/config.yml` 中取消注释并填入：
   ```yaml
   base_url: https://your-oauth-worker.your-subdomain.workers.dev
   ```
4. 推送 `main` 后即同时支持 OAuth 一键登录。

---

## 五、日常维护与快速回滚

- **本地预览开发**：`npm run dev`（默认 `http://localhost:4321/`）
- **本地静态构建检查**：`npm run check && npm run build`
- **紧急回滚到旧版 Hexo 博客**：
  ```bash
  git checkout main
  git reset --hard backup/legacy-hexo
  git push --force-with-lease origin main
  gh api -X PUT repos/dr34mch41/dr34mch41.github.io/pages -f build_type=legacy -f 'source[branch]=main' -f 'source[path]=/'
  ```
