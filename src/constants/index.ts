// 绘本岛品牌配置
export const BRAND_CONFIG = {
  name: '绘本岛',
  englishName: 'HuibenDAO',
  slogan: '让亲子时光，更温暖一点',
  description: '面向中国亲子家庭的绘本阅读 + 亲子活动平台',
  logo: {
    text: '绘本岛',
    concept: '打开的绘本变成小岛的形状，岛上长出一棵树',
    style: '手绘风格，色调柔和亲切'
  }
}

// 主题色彩配置
export const THEME_COLORS = {
  primary: {
    50: '#fefdf8',
    100: '#fdf9f0',
    200: '#faf2e1',
    300: '#f5e8c9',
    400: '#eed9a3',
    500: '#e5c67a', // 主色调 - 温暖米黄
    600: '#d4b569',
    700: '#b89a55',
    800: '#957d48',
    900: '#7a663c',
  },
  secondary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9', // 辅助色 - 天空蓝
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
  },
  accent: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24', // 强调色 - 温暖淡黄
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
  }
}

// 年龄段配置
export const AGE_RANGES = [
  { min: 0, max: 2, label: '0-2岁', description: '启蒙认知期' },
  { min: 3, max: 4, label: '3-4岁', description: '语言发展期' },
  { min: 5, max: 6, label: '5-6岁', description: '想象力爆发期' },
  { min: 7, max: 8, label: '7-8岁', description: '逻辑思维期' },
  { min: 9, max: 12, label: '9-12岁', description: '深度阅读期' },
]

// 绘本分类配置
export const BOOK_CATEGORIES = [
  { id: 'emotion', name: '情绪管理', icon: '😊', description: '帮助孩子认识和管理情绪' },
  { id: 'friendship', name: '友情社交', icon: '👫', description: '培养社交技能和友谊观念' },
  { id: 'nature', name: '自然科普', icon: '🌱', description: '探索自然世界的奥秘' },
  { id: 'family', name: '家庭亲情', icon: '🏠', description: '感受家庭的温暖与关爱' },
  { id: 'adventure', name: '冒险探索', icon: '🗺️', description: '激发勇气和探索精神' },
  { id: 'imagination', name: '想象力', icon: '✨', description: '释放无限创意和想象' },
  { id: 'habits', name: '生活习惯', icon: '🌟', description: '养成良好生活习惯' },
  { id: 'culture', name: '传统文化', icon: '🏮', description: '传承中华文化精髓' },
]

// 活动类型配置
export const ACTIVITY_TYPES = [
  { id: 'storytelling', name: '绘本故事会', icon: '📚', color: 'bg-primary-100 text-primary-700' },
  { id: 'handcraft', name: '亲子手工', icon: '✂️', color: 'bg-secondary-100 text-secondary-700' },
  { id: 'outdoor', name: '户外探索', icon: '🌳', color: 'bg-accent-100 text-accent-700' },
  { id: 'cooking', name: '亲子烘焙', icon: '🧁', color: 'bg-pink-100 text-pink-700' },
  { id: 'music', name: '音乐律动', icon: '🎵', color: 'bg-purple-100 text-purple-700' },
  { id: 'science', name: '科学实验', icon: '🔬', color: 'bg-green-100 text-green-700' },
]

// 支付方式配置
export const PAYMENT_METHODS = [
  { id: 'wechat', name: '微信支付', icon: '💚', available: true },
  { id: 'alipay', name: '支付宝', icon: '💙', available: true },
  { id: 'bankcard', name: '银行卡', icon: '💳', available: false }, // 暂不支持
]

// 订单状态配置
export const ORDER_STATUS = {
  pending: { label: '待支付', color: 'text-yellow-600 bg-yellow-50', icon: '⏳' },
  paid: { label: '已支付', color: 'text-green-600 bg-green-50', icon: '✅' },
  shipped: { label: '已发货', color: 'text-blue-600 bg-blue-50', icon: '🚚' },
  completed: { label: '已完成', color: 'text-gray-600 bg-gray-50', icon: '🎉' },
  cancelled: { label: '已取消', color: 'text-red-600 bg-red-50', icon: '❌' },
}

// 阅读成就配置
export const READING_ACHIEVEMENTS = [
  { id: 'first_book', name: '初次阅读', description: '完成第一本书的阅读', icon: '🌟', requirement: 1 },
  { id: 'week_warrior', name: '一周战士', description: '连续阅读7天', icon: '⚔️', requirement: 7 },
  { id: 'month_master', name: '月度大师', description: '连续阅读30天', icon: '👑', requirement: 30 },
  { id: 'bookworm', name: '书虫称号', description: '累计阅读50本书', icon: '📖', requirement: 50 },
  { id: 'speed_reader', name: '速读达人', description: '单日阅读时长超过60分钟', icon: '⚡', requirement: 60 },
]

// 默认分页配置
export const PAGINATION_CONFIG = {
  pageSize: 12, // 每页显示12条数据
  pageSizeOptions: [12, 24, 36, 48],
}

// 文件上传配置
export const UPLOAD_CONFIG = {
  maxSize: 5 * 1024 * 1024, // 5MB
  accept: {
    image: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  },
  maxFiles: 5, // 最多5个文件
}

// API响应状态码
export const API_STATUS = {
  SUCCESS: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,
}

// 缓存时间配置（秒）
export const CACHE_TIMES = {
  STATIC_DATA: 3600, // 1小时
  USER_DATA: 300, // 5分钟
  BOOK_LIST: 600, // 10分钟
  ACTIVITY_LIST: 300, // 5分钟
  ORDER_DATA: 60, // 1分钟
}