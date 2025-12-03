## 1. 架构设计

```mermaid
graph TD
    A[用户浏览器] --> B[React前端应用]
    B --> C[Supabase客户端]
    C --> D[Supabase认证服务]
    C --> E[Supabase数据库]
    C --> F[Supabase存储服务]
    B --> G[支付网关]
    B --> H[地图服务API]

    subgraph "前端层"
        B
    end

    subgraph "后端服务层(Supabase BaaS)"
        D
        E
        F
    end

    subgraph "第三方服务"
        G
        H
    end
```

## 2. 技术描述

- **前端**: React@18 + TypeScript@5 + Vite@4 + Tailwind CSS@3
- **状态管理**: Zustand@4 + React Query@4
- **后端**: Supabase (PostgreSQL数据库 + 认证 + 存储)
- **部署**: Vercel (前端) + Supabase (后端服务)
- **支付**: 微信支付 + 支付宝 (通过第三方支付SDK)
- **地图服务**: 高德地图API (活动位置服务)

## 3. 路由定义

| 路由路径 | 页面用途 | 权限要求 |
|----------|----------|----------|
| / | 首页，展示推荐内容和导航入口 | 公开访问 |
| /login | 登录页面，支持手机号和微信登录 | 公开访问 |
| /register | 注册页面，创建用户账户 | 公开访问 |
| /picture-books | 绘本馆主页，分类浏览绘本 | 公开访问 |
| /picture-books/:id | 绘本详情页，展示详细信息和阅读功能 | 公开访问 |
| /picture-books/read/:id | 在线阅读页面，提供阅读界面 | 需要登录 |
| /activities | 亲子活动列表页，展示所有活动 | 公开访问 |
| /activities/:id | 活动详情页，展示活动信息和报名功能 | 公开访问 |
| /activities/register/:id | 活动报名页面，填写报名信息 | 需要登录 |
| /reading-record | 阅读记录页面，展示个人阅读数据 | 需要登录 |
| /reading-record/calendar | 打卡日历页面，显示打卡记录 | 需要登录 |
| /cart | 购物车页面，管理选购商品 | 需要登录 |
| /checkout | 结算页面，确认订单和支付 | 需要登录 |
| /profile | 个人中心主页，用户信息中心 | 需要登录 |
| /profile/children | 孩子档案管理，添加/编辑孩子信息 | 需要登录 |
| /profile/orders | 订单管理页面，查看历史订单 | 需要登录 |
| /profile/settings | 设置页面，修改密码和个人信息 | 需要登录 |
| /customer-service | 客服中心页面，联系客服和帮助 | 需要登录 |

## 4. 数据模型

### 4.1 数据库实体关系图

```mermaid
erDiagram
    USERS ||--o{ CHILDREN : has
    USERS ||--o{ ORDERS : places
    USERS ||--o{ READING_RECORDS : creates
    USERS ||--o{ ACTIVITY_REGISTRATIONS : participates
    CHILDREN ||--o{ READING_RECORDS : owns
    PICTURE_BOOKS ||--o{ READING_RECORDS : contains
    PICTURE_BOOKS ||--o{ ORDER_ITEMS : includes
    ACTIVITIES ||--o{ ACTIVITY_REGISTRATIONS : has
    ORDERS ||--o{ ORDER_ITEMS : contains

    USERS {
        uuid id PK
        string email UK
        string phone UK
        string password_hash
        string nickname
        string avatar_url
        string role
        timestamp created_at
        timestamp updated_at
    }

    CHILDREN {
        uuid id PK
        uuid user_id FK
        string name
        date birth_date
        string gender
        string interests
        timestamp created_at
    }

    PICTURE_BOOKS {
        uuid id PK
        string title
        string author
        string illustrator
        string publisher
        string isbn
        text description
        integer age_min
        integer age_max
        decimal price
        string cover_image_url
        jsonb images
        string category
        jsonb tags
        float rating
        integer stock
        timestamp created_at
    }

    ACTIVITIES {
        uuid id PK
        string title
        text description
        string location
        decimal latitude
        decimal longitude
        timestamp start_time
        timestamp end_time
        integer age_min
        integer age_max
        integer max_participants
        decimal price
        string status
        string organizer
        timestamp created_at
    }

    READING_RECORDS {
        uuid id PK
        uuid user_id FK
        uuid child_id FK
        uuid book_id FK
        integer read_duration
        integer progress
        date read_date
        boolean is_completed
        jsonb notes
        timestamp created_at
    }

    ORDERS {
        uuid id PK
        uuid user_id FK
        string order_number UK
        decimal total_amount
        string status
        jsonb shipping_address
        string payment_method
        timestamp paid_at
        timestamp created_at
    }

    ORDER_ITEMS {
        uuid id PK
        uuid order_id FK
        uuid book_id FK
        integer quantity
        decimal unit_price
        decimal subtotal
    }

    ACTIVITY_REGISTRATIONS {
        uuid id PK
        uuid user_id FK
        uuid activity_id FK
        uuid child_id FK
        string contact_phone
        string status
        decimal paid_amount
        timestamp created_at
    }
```

### 4.2 数据定义语言

#### 用户表 (users)
```sql
-- 创建用户表
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(20) UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    nickname VARCHAR(100) NOT NULL,
    avatar_url TEXT,
    role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_phone ON users(phone);
CREATE INDEX idx_users_role ON users(role);

-- 授权访问权限
GRANT SELECT ON users TO anon;
GRANT ALL PRIVILEGES ON users TO authenticated;
```

#### 孩子档案表 (children)
```sql
-- 创建孩子档案表
CREATE TABLE children (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    birth_date DATE NOT NULL,
    gender VARCHAR(10) CHECK (gender IN ('male', 'female')),
    interests TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_children_user_id ON children(user_id);

-- 授权访问权限
GRANT SELECT ON children TO anon;
GRANT ALL PRIVILEGES ON children TO authenticated;
```

#### 绘本表 (picture_books)
```sql
-- 创建绘本表
CREATE TABLE picture_books (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255),
    illustrator VARCHAR(255),
    publisher VARCHAR(255),
    isbn VARCHAR(20) UNIQUE,
    description TEXT,
    age_min INTEGER CHECK (age_min >= 0 AND age_min <= 18),
    age_max INTEGER CHECK (age_max >= 0 AND age_max <= 18),
    price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
    cover_image_url TEXT,
    images JSONB DEFAULT '[]',
    category VARCHAR(100),
    tags JSONB DEFAULT '[]',
    rating DECIMAL(3,2) DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
    stock INTEGER DEFAULT 0 CHECK (stock >= 0),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_picture_books_category ON picture_books(category);
CREATE INDEX idx_picture_books_age ON picture_books(age_min, age_max);
CREATE INDEX idx_picture_books_rating ON picture_books(rating DESC);
CREATE INDEX idx_picture_books_created_at ON picture_books(created_at DESC);

-- 授权访问权限
GRANT SELECT ON picture_books TO anon;
GRANT ALL PRIVILEGES ON picture_books TO authenticated;
```

#### 阅读记录表 (reading_records)
```sql
-- 创建阅读记录表
CREATE TABLE reading_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    child_id UUID REFERENCES children(id) ON DELETE CASCADE,
    book_id UUID NOT NULL REFERENCES picture_books(id) ON DELETE CASCADE,
    read_duration INTEGER DEFAULT 0 CHECK (read_duration >= 0),
    progress INTEGER DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
    read_date DATE NOT NULL DEFAULT CURRENT_DATE,
    is_completed BOOLEAN DEFAULT false,
    notes JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_reading_records_user_id ON reading_records(user_id);
CREATE INDEX idx_reading_records_child_id ON reading_records(child_id);
CREATE INDEX idx_reading_records_book_id ON reading_records(book_id);
CREATE INDEX idx_reading_records_read_date ON reading_records(read_date);
CREATE INDEX idx_reading_records_is_completed ON reading_records(is_completed);

-- 授权访问权限
GRANT SELECT ON reading_records TO anon;
GRANT ALL PRIVILEGES ON reading_records TO authenticated;
```

#### 订单表 (orders)
```sql
-- 创建订单表
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL CHECK (total_amount >= 0),
    status VARCHAR(50) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'shipped', 'completed', 'cancelled')),
    shipping_address JSONB NOT NULL,
    payment_method VARCHAR(50),
    paid_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);

-- 授权访问权限
GRANT SELECT ON orders TO anon;
GRANT ALL PRIVILEGES ON orders TO authenticated;
```

## 5. 前端架构设计

### 5.1 组件架构

```
src/
├── components/           # 通用组件
│   ├── common/          # 基础组件
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   └── Modal.tsx
│   ├── layout/          # 布局组件
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Sidebar.tsx
│   │   └── Layout.tsx
│   └── business/        # 业务组件
│       ├── PictureBookCard.tsx
│       ├── ActivityCard.tsx
│       └── ReadingProgress.tsx
├── pages/               # 页面组件
│   ├── Home.tsx
│   ├── PictureBooks.tsx
│   ├── Activities.tsx
│   ├── ReadingRecord.tsx
│   ├── Profile.tsx
│   └── Login.tsx
├── hooks/               # 自定义Hooks
│   ├── useAuth.ts
│   ├── useCart.ts
│   ├── useReading.ts
│   └── useLocation.ts
├── stores/              # 状态管理
│   ├── authStore.ts
│   ├── cartStore.ts
│   └── userStore.ts
├── services/            # API服务
│   ├── api.ts
│   ├── auth.ts
│   ├── books.ts
│   └── activities.ts
├── utils/               # 工具函数
│   ├── format.ts
│   ├── validate.ts
│   └── constants.ts
└── types/               # TypeScript类型定义
    ├── user.ts
    ├── book.ts
    ├── activity.ts
    └── order.ts
```

### 5.2 状态管理设计

使用Zustand进行状态管理，主要包含以下store：

- **authStore**: 用户认证状态、登录信息、权限管理
- **cartStore**: 购物车状态、商品管理、价格计算
- **userStore**: 用户信息、孩子档案、个人设置
- **readingStore**: 阅读记录、打卡状态、阅读进度
- **uiStore**: 界面状态、加载状态、通知消息

### 5.3 API服务层

基于Supabase客户端封装API服务：

```typescript
// services/api.ts
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
)

export default supabase
```

主要API模块：
- **auth.ts**: 用户认证相关API
- **books.ts**: 绘本数据相关API
- **activities.ts**: 亲子活动相关API
- **orders.ts**: 订单管理相关API
- **reading.ts**: 阅读记录相关API