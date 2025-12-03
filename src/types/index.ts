// 用户相关类型
export interface User {
  id: string
  email?: string
  phone?: string
  nickname: string
  avatar_url?: string
  role: 'user' | 'admin'
  created_at: string
  updated_at: string
}

export interface Child {
  id: string
  user_id: string
  name: string
  birth_date: string
  gender?: 'male' | 'female'
  interests?: string
  created_at: string
}

// 绘本相关类型
export interface PictureBook {
  id: string
  title: string
  author?: string
  illustrator?: string
  publisher?: string
  isbn?: string
  description?: string
  age_min: number
  age_max: number
  price: number
  cover_image_url?: string
  images?: string[]
  category?: string
  tags?: string[]
  rating: number
  stock: number
  created_at: string
}

export interface BookCategory {
  id: string
  name: string
  icon: string
  description: string
}

// 活动相关类型
export interface Activity {
  id: string
  title: string
  description: string
  location: string
  latitude?: number
  longitude?: number
  start_time: string
  end_time: string
  age_min: number
  age_max: number
  max_participants: number
  price: number
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled'
  organizer: string
  created_at: string
}

export interface ActivityRegistration {
  id: string
  user_id: string
  activity_id: string
  child_id?: string
  contact_phone: string
  status: 'pending' | 'confirmed' | 'cancelled'
  paid_amount: number
  created_at: string
}

// 阅读记录相关类型
export interface ReadingRecord {
  id: string
  user_id: string
  child_id?: string
  book_id: string
  read_duration: number // 阅读时长（分钟）
  progress: number // 阅读进度（0-100）
  read_date: string
  is_completed: boolean
  notes?: Record<string, any>
  created_at: string
  book?: PictureBook // 关联的绘本信息
}

// 订单相关类型
export interface Order {
  id: string
  user_id: string
  order_number: string
  total_amount: number
  status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled'
  shipping_address: ShippingAddress
  payment_method?: string
  paid_at?: string
  created_at: string
  items?: OrderItem[]
}

export interface OrderItem {
  id: string
  order_id: string
  book_id: string
  quantity: number
  unit_price: number
  subtotal: number
  book?: PictureBook // 关联的绘本信息
}

export interface ShippingAddress {
  name: string
  phone: string
  province: string
  city: string
  district: string
  detail: string
  postal_code?: string
}

// 购物车相关类型
export interface CartItem {
  book_id: string
  quantity: number
  book?: PictureBook
}

// 支付相关类型
export interface PaymentMethod {
  id: string
  name: string
  icon: string
  available: boolean
}

// 通用响应类型
export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// 搜索和筛选类型
export interface SearchParams {
  keyword?: string
  category?: string
  ageMin?: number
  ageMax?: number
  priceMin?: number
  priceMax?: number
  rating?: number
  sortBy?: 'created_at' | 'price' | 'rating' | 'title'
  sortOrder?: 'asc' | 'desc'
  page?: number
  pageSize?: number
}

export interface ActivitySearchParams extends SearchParams {
  location?: string
  dateFrom?: string
  dateTo?: string
  type?: string
}

// 用户设置类型
export interface UserSettings {
  theme: 'light' | 'dark' | 'auto'
  notifications: {
    email: boolean
    push: boolean
    sms: boolean
  }
  privacy: {
    profileVisible: boolean
    readingVisible: boolean
  }
}

// 阅读统计类型
export interface ReadingStats {
  totalBooks: number
  totalTime: number // 总阅读时长（分钟）
  totalDays: number // 阅读天数
  currentStreak: number // 连续阅读天数
  longestStreak: number // 最长连续阅读天数
  averageTime: number // 平均阅读时长
  completedBooks: number // 完成阅读的书本数
  monthlyGoal: number // 月度目标
  monthlyProgress: number // 月度进度
}

// 成就系统类型
export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  requirement: number
  type: 'count' | 'streak' | 'time' | 'completion'
  unlocked: boolean
  unlockedAt?: string
  progress: number
}

// 通知消息类型
export interface Notification {
  id: string
  user_id: string
  type: 'system' | 'order' | 'activity' | 'reading' | 'achievement'
  title: string
  content: string
  is_read: boolean
  created_at: string
  data?: Record<string, any>
}

// 客服消息类型
export interface SupportTicket {
  id: string
  user_id: string
  subject: string
  content: string
  status: 'open' | 'in_progress' | 'resolved' | 'closed'
  priority: 'low' | 'medium' | 'high'
  created_at: string
  updated_at: string
  replies?: SupportReply[]
}

export interface SupportReply {
  id: string
  ticket_id: string
  user_id: string
  content: string
  is_staff: boolean
  created_at: string
}

// 评价类型
export interface Review {
  id: string
  user_id: string
  book_id: string
  rating: number
  content?: string
  images?: string[]
  is_anonymous: boolean
  created_at: string
  user?: User
}

// 收藏类型
export interface Favorite {
  id: string
  user_id: string
  book_id?: string
  activity_id?: string
  created_at: string
  book?: PictureBook
  activity?: Activity
}