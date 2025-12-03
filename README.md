# 绘本岛 - 儿童绘本阅读与活动平台

一个专为儿童和家长设计的绘本阅读、购买与亲子活动平台。

## ✨ 功能特性

- 📚 **绘本商城** - 精选优质儿童绘本，支持分类浏览、搜索和购买
- 🎠 **精彩活动** - 亲子活动报名，线下阅读会、绘本分享等
- 📖 **阅读记录** - 记录孩子的阅读历程，追踪阅读进度和时长
- 📊 **阅读统计** - 可视化阅读数据，连续阅读天数、月度目标等
- 🏆 **成就系统** - 激励孩子持续阅读，解锁各类阅读成就
- 🛒 **购物车** - 便捷的购物流程，支持多种支付方式
- 👶 **儿童档案** - 管理孩子信息，获取年龄匹配的绘本推荐
- ⭐ **收藏评价** - 收藏喜爱的绘本，分享阅读心得

## 🛠️ 技术栈

### 前端

| 类别 | 技术 |
|------|------|
| **框架** | React 18 + Vite 6 |
| **语言** | TypeScript 5 |
| **路由** | React Router DOM 7 |
| **状态管理** | Zustand 5 |
| **数据请求** | TanStack Query 5 |
| **样式** | Tailwind CSS 3 |
| **动画** | Framer Motion 12 |
| **图标** | Lucide React |
| **通知** | Sonner |

### 后端

| 类别 | 技术 |
|------|------|
| **BaaS** | Supabase |
| **数据库** | PostgreSQL (Supabase 提供) |
| **认证** | Supabase Auth |
| **存储** | Supabase Storage |

### 开发工具

| 类别 | 技术 |
|------|------|
| **包管理** | npm |
| **代码规范** | ESLint |
| **类型检查** | TypeScript |
| **部署** | Vercel |

## 📦 快速开始

### 环境要求

- Node.js 18+

### 安装步骤

1. **克隆项目**

```bash
git clone <your-repo-url>
cd huiben
```

2. **安装依赖**

```bash
npm install
```

3. **可选：配置 Supabase 环境变量**

如需接入后端服务，请在项目根目录创建 `.env.local` 并填写以下配置：

```env
# Supabase 配置
VITE_SUPABASE_URL="https://your-project.supabase.co"
VITE_SUPABASE_ANON_KEY="your-anon-key"
```

4. **启动开发服务器**

```bash
npm run dev
```


## 📂 项目结构

```
huiben/
├── public/                   # 静态资源
├── src/
│   ├── assets/              # 图片、字体等资源
│   ├── components/          # 组件
│   │   ├── common/          # 通用组件
│   │   │   ├── Button.tsx   # 按钮组件
│   │   │   ├── Card.tsx     # 卡片组件
│   │   │   ├── Input.tsx    # 输入框组件
│   │   │   └── Modal.tsx    # 弹窗组件
│   │   ├── business/        # 业务组件
│   │   │   ├── ActivityCard.tsx      # 活动卡片
│   │   │   └── PictureBookCard.tsx   # 绘本卡片
│   │   ├── home/            # 首页组件
│   │   │   ├── FeaturedBooks.tsx     # 精选绘本
│   │   │   ├── HeroCarousel.tsx      # 轮播图
│   │   │   ├── HomeSearch.tsx        # 搜索组件
│   │   │   └── RecommendedActivities.tsx # 推荐活动
│   │   └── Empty.tsx        # 空状态组件
│   ├── constants/           # 常量定义
│   ├── hooks/               # 自定义 Hooks
│   ├── lib/                 # 工具库
│   ├── pages/               # 页面
│   │   └── Home.tsx         # 首页
│   ├── stores/              # Zustand 状态管理
│   │   ├── authStore.ts     # 认证状态
│   │   ├── cartStore.ts     # 购物车状态
│   │   ├── readingStore.ts  # 阅读记录状态
│   │   └── uiStore.ts       # UI 状态
│   ├── types/               # TypeScript 类型定义
│   │   └── index.ts         # 类型导出
│   ├── App.tsx              # 应用入口
│   ├── main.tsx             # 渲染入口
│   └── index.css            # 全局样式
├── index.html               # HTML 模板
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vite.config.ts
└── vercel.json              # Vercel 部署配置
```

## 🎯 核心功能使用指南

### 1. 绘本浏览与购买

- **浏览绘本**：首页展示精选绘本，支持分类筛选
- **搜索绘本**：按关键词、年龄、价格等条件搜索
- **绘本详情**：查看绘本介绍、评价、库存等信息
- **加入购物车**：选择数量，添加到购物车
- **下单支付**：填写收货地址，选择支付方式完成购买

### 2. 活动报名

- **浏览活动**：查看即将举办的亲子活动
- **活动详情**：了解活动时间、地点、费用、人数限制
- **报名参加**：选择参与的孩子，填写联系方式
- **活动状态**：查看报名状态和活动进展

### 3. 阅读记录

- **记录阅读**：记录每次阅读的绘本、时长、进度
- **阅读笔记**：添加阅读心得和感想
- **历史记录**：查看完整的阅读历史

### 4. 阅读统计与成就

- **统计面板**：查看总阅读时长、阅读天数、完成书籍数
- **连续阅读**：追踪连续阅读天数，保持阅读习惯
- **月度目标**：设置并追踪月度阅读目标
- **成就解锁**：完成特定目标解锁阅读成就徽章

## 🔧 开发命令

```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 代码检查
npm run lint

# 类型检查
npm run check
```

## 📡 在线预览

项目已部署到 Vercel，可直接访问：

- 主域名：https://traehuibenfk4w.vercel.app
- 预览地址：https://huibendao-4hv6n7sbn-carls-projects-df1195ad.vercel.app

## 🚀 推送到 GitHub（首次）

如果这是一个本地项目，且尚未绑定远程仓库：

```bash
git init
git add .
git commit -m "初始化项目：绘本岛"

# 在 GitHub 上创建一个新仓库，实际地址：
# https://github.com/hajicheng/huibendao
git remote add origin https://github.com/hajicheng/huibendao.git
git branch -M main
git push -u origin main
```

如果仓库已存在，直接推送变更：

```bash
git add .
git commit -m "更新README与部署信息"
git push
```

### 远程地址维护

如已存在 `origin`，更新为当前仓库地址：

```bash
git remote set-url origin https://github.com/hajicheng/huibendao.git
```

### 可选：使用 SSH（更稳定）

```bash
# 生成 SSH 密钥（按提示保存，默认路径即可）
ssh-keygen -t ed25519 -C "你的邮箱"

# 将公钥添加到 GitHub：Settings → SSH and GPG keys
# 然后切换远程为 SSH
git remote set-url origin git@github.com:hajicheng/huibendao.git

# 推送
git push -u origin main
```

### Windows 认证建议（HTTPS 推送）

```bash
# 启用凭据管理器，保存 GitHub 登录或 PAT
git config --global credential.helper manager-core

# 遇到登录框：用户名填 GitHub 用户名，密码填 Personal Access Token（含 repo 权限）
```

### 常用工作流速查

```bash
# 拉取最新变更
git pull

# 提交并推送
git add .
git commit -m "更新：README 与部署信息"
git push
```

## 📝 开发计划

- [x] 项目初始化与基础架构
- [x] 首页布局与轮播图
- [x] 绘本卡片与列表组件
- [x] 活动卡片与推荐组件
- [x] 搜索功能组件
- [x] Zustand 状态管理
- [x] TypeScript 类型定义
- [ ] 用户认证系统
- [ ] 绘本详情页
- [ ] 购物车与订单流程
- [ ] 活动报名流程
- [ ] 阅读记录功能
- [ ] 个人中心页面
- [ ] 阅读统计可视化
- [ ] 成就系统实现
- [ ] 后端 API 对接
 - [x] 部署与上线

