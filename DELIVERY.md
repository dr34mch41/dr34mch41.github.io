# `dr34mch41的部落阁` 交付文档（Hermes 无缝交接与上线手册）

> **致 Hermes**：本项目已在本地完成重构、构建检查与无头浏览器视觉验收。
> 所有代码均提交在本地分支 **`refactor/vista-aero-blog`**，**尚未推送到远端、未改动 `main` 分支、未修改线上 GitHub Pages 设置**。
> 按下方「第三节 · Hermes 自动化上线步骤」顺序执行即可无缝上线。

---

## 一、项目摘要与本地状态

- **本地仓库路径**：`/home/qzchai/Documents/agy/dr34mch41.github.io`
- **GitHub 目标仓库**：`dr34mch41/dr34mch41.github.io`（`https://dr34mch41.github.io/`，无自定义域名 `CNAME`）
- **本地 Git 分支结构**：
  - `main`：保持原 Hexo 静态提交 `40d8395`（未改动）
  - `backup/legacy-hexo`：旧版 Hexo 静态产物备份分支（指向 `40d8395`）
  - `refactor/vista-aero-blog`：**最终定稿代码所在分支**（已通过 `astro check` 与 `astro build`）

### 最终定稿设计：方案 D2A（古早暗黑 Linux GUI 桌面风）

- **视觉风格**：纯黑微网格底色 + 熏黑玻璃窗口外壳 + 全站控件统一「上下分半高光渐变 + 3D 凹凸立体边框」+ 凹陷式 CRT/玻璃内槽 + 经典菜单栏与底部双工作区任务栏（已移除 IE6 浅色皮肤，且界面上不显示任何内部代号/假系统标识）。
- **左侧栏模块（按定稿顺序）**：
  1. `DIRECTORY`（动态目录树：随文章标签自动增减）
  2. `VFD.CLOCK`（实时走秒荧光管时钟 + 发布首篇文章后自动计算运行天数）
  3. `ACTIVITY.MAP`（70 天翡翠绿 LED 写作热力矩阵：真实读取文章 `pubDate` 自动点亮）
  4. `QUICK.SHELL`（加长版交互终端：支持 `help`、`ls`、`open <n>`、`tag <t>`、`about`、`admin`、`whoami`、`neofetch`、`uname`、`clear`）
  5. `NOW.STATUS`（全动态状态卡：在 `/admin` 中自由增删改状态条目与可选进度条）
  6. `RANDOM.JUMP`（随机抽签读文）
  7. `SYS.INFO`（站长/引擎/CMS/最近更新日期）
- **关于我页面（`/about/`）**：Twitter 风格自定义顶部背景图（默认暗黑网格占位图 `public/images/about-banner.svg`），悬浮展示 `@dr34mch41`、头像、`关于我 // about.md`、`UPDATED` 日期与 `✎ edit` 按钮；背景图与头像均可在 `/admin` 直接上传替换。
- **默认空白初始态（按用户要求）**：
  - 保留站点大标题（`dr34mch41的部落阁` / `只作为记录`）与界面骨架。
  - **所有示例/旧文章、标签、旧配图、`about.md` 正文、`nowStatus` 条目及外链均已清空**（默认 0 篇文章、0 个标签），部署后所有列表、目录树、热力图、归档与标签页均会在 `/admin` 发布内容后全自动生成。

### 技术栈

| 模块 | 选型 | 说明 |
| :--- | :--- | :--- |
| 静态站点框架 | **Astro 5** (`^5.7.0`) | Content Layer API + Zod Schema + Shiki (`tokyo-night`) 语法高亮 |
| 样式体系 | **Tailwind CSS v4** + 定制 D2A CSS Token | 零外部字体/CDN 阻塞，移动端自适应 |
| 订阅与 SEO | `@astrojs/rss` + `@astrojs/sitemap` | 自动生成 `/rss.xml`、`/sitemap-index.xml`、Canonical 与 OpenGraph |
| 在线写作后台 | **Sveltia CMS**（`/admin`） | 纯静态托管，支持 GitHub Fine-grained PAT 或 Cloudflare Workers OAuth |
| 自动部署 | **GitHub Actions** (`withastro/action@v3` + `actions/deploy-pages@v4`) | 推送 `main` 或 `/admin` 发布后 30–60 秒自动更新 |

---

## 二、目录与关键文件索引

```text
dr34mch41.github.io/
├── .github/workflows/deploy.yml   # GitHub Pages 自动构建与部署工作流
├── astro.config.mjs               # Astro 5 配置（site, sitemap, tailwind, shiki）
├── package.json                   # 依赖与脚本 (dev / build / preview / check)
├── DELIVERY.md                    # 本交接文档
├── public/
│   ├── favicon.svg                # 熏黑翡翠 >_ 图标
│   ├── admin/
│   │   ├── index.html             # Sveltia CMS 入口 (/admin)
│   │   └── config.yml             # GitHub 后端与文章/关于页/全局配置模型
│   └── images/
│       ├── about-banner.svg       # /about/ 默认占位背景图（可在 /admin 替换）
│       └── uploads/.gitkeep       # /admin 上传图片默认目录
└── src/
    ├── content.config.ts          # posts / pages Zod Schema
    ├── content/
    │   ├── posts/.gitkeep         # 博客 Markdown 文章目录（默认空，/admin 发布写入此处）
    │   └── pages/about.md         # 关于我页面（默认仅含标题与占位头图）
    ├── data/site.json             # 站名/公告/NOW.STATUS/外链（可在 /admin 编辑）
    ├── styles/global.css          # 方案 D2A 暗黑 Linux GUI 3D 立体高光全局样式
    ├── utils/posts.ts             # 文章排序、slug、阅读时长与标签统计
    ├── layouts/VistaLayout.astro  # 窗口外壳、菜单栏、工具栏、标签页、任务栏与图片灯箱
    ├── components/
    │   ├── ExplorerSidebar.astro  # DIRECTORY / VFD.CLOCK / ACTIVITY.MAP / QUICK.SHELL / NOW.STATUS / RANDOM.JUMP / SYS.INFO
    │   ├── ArticleTocSidebar.astro# 文章页左侧 OUTLINE 目录 (TOC) 与上下篇
    │   └── RetroBadges.astro      # 底部等宽状态栏与 RSS 入口
    └── pages/
        ├── index.astro            # 首页（支持空态与实时搜索/标签筛选）
        ├── posts/[slug].astro     # 文章阅读页（Shiki 高亮、[COPY]、图片灯箱、/admin 直达编辑）
        ├── archives/index.astro   # 时间轴归档页
        ├── tags/index.astro       # 标签目录页
        ├── tags/[tag].astro       # 单标签筛选页
        ├── about.astro            # Twitter 风格悬浮头图关于页
        ├── rss.xml.js             # RSS 2.0 订阅源
        └── 404.astro              # 404 页面
```

---

## 三、Hermes 自动化上线步骤（按序执行）

### Step 1：确认账号与本地干净构建

```bash
cd /home/qzchai/Documents/agy/dr34mch41.github.io
gh auth status   # 确认当前活跃账号为 dr34mch41（含 repo / workflow 权限）
rm -rf .astro node_modules/.astro dist
npm ci && npm run check && npm run build
```

> 注：因为默认状态 `src/content/posts/` 为空，`astro build` 输出 `[WARN] [glob-loader] No files found` 属于正常提示，退出码为 `0` 且会正常构建 5 个核心页面 + `/rss.xml` + `/sitemap-index.xml` + `/admin/`。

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

### Step 4：切换 GitHub Pages 部署源为 GitHub Actions (`workflow`)

> 旧站点原本是 `build_type: "legacy"`（直接读 `main` 根目录），**必须切换为 `workflow`**，否则 GitHub Pages 不会使用 Actions 构建产物。

```bash
gh api -X PUT repos/dr34mch41/dr34mch41.github.io/pages -f build_type=workflow
```

确认返回 JSON 中包含 `"build_type": "workflow"`。

### Step 5：触发并监控首次自动部署

```bash
gh workflow run deploy.yml
gh run list --workflow=deploy.yml --limit 3
gh run watch
```

### Step 6：线上验收清单

- [ ] `https://dr34mch41.github.io/` 正常呈现方案 D2A 暗黑立体界面、`0 POSTS · 0 TAGS` 空白默认态
- [ ] `https://dr34mch41.github.io/about/` 正常显示 Twitter 风格占位背景图与悬浮标题/`✎ edit`
- [ ] `/archives/`、`/tags/`、`/rss.xml`、`/sitemap-index.xml`、`/404.html` 均正常访问
- [ ] `https://dr34mch41.github.io/admin/` 正常加载 Sveltia CMS 登录界面
- [ ] 在 `/admin` 发布第一篇带标签的测试文章后，验证 GitHub Actions 自动构建并在首页、`DIRECTORY`、`ACTIVITY.MAP`、`/archives/`、`/tags/` 自动出现

---

## 四、`/admin`（Sveltia CMS）登录与内容管理指南

### 方案 A：GitHub Fine-grained PAT（零外部服务，立即可用）

1. 登录 GitHub（`dr34mch41`）→ **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**。
2. **Repository access** 选择 **Only select repositories → `dr34mch41/dr34mch41.github.io`**。
3. **Permissions → Repository permissions → Contents** 设置为 **Read and write**。
4. 访问 `https://dr34mch41.github.io/admin/`，选择 **Sign in with Token** 粘贴 Token（仅保存在你的浏览器本地）。
5. 登录后即可直接在线管理：
   - **博客文章**：写 Markdown、打标签、设 `NEW/HOT/PIN` 徽章、拖拽上传图片（自动存入 `public/images/uploads/`）
   - **独立页面 → 关于我**：上传替换顶部背景图 (`banner`)、个人头像 (`avatar`) 并编辑 Markdown 正文
   - **站点配置与公告 (`site.json`)**：编辑站名/公告、`NOW.STATUS` 状态条目与进度条开关、以及外链列表

### 方案 B（可选）：Cloudflare Workers GitHub OAuth 一键登录

1. 使用官方模板 `sveltia/sveltia-cms-auth` 部署到 Cloudflare Workers。
2. 在 GitHub 创建 OAuth App 指向该 Worker URL，并在 Worker 环境变量配置 `GITHUB_CLIENT_ID`、`GITHUB_CLIENT_SECRET` 和 `ALLOWED_DOMAINS=dr34mch41.github.io`。
3. 在 `public/admin/config.yml` 中取消注释并填入 `base_url: https://<your-worker>.workers.dev`，推送 `main` 即可免 Token 一键登录。

---

## 五、日常维护与一键回滚

- **本地开发预览**：`npm run dev`（`http://localhost:4321/`）
- **本地生产构建验证**：`npm run check && npm run build`
- **一键回滚到旧版 Hexo 博客**：
  ```bash
  git checkout main
  git reset --hard backup/legacy-hexo
  git push --force-with-lease origin main
  gh api -X PUT repos/dr34mch41/dr34mch41.github.io/pages -f build_type=legacy -f 'source[branch]=main' -f 'source[path]=/'
  ```
