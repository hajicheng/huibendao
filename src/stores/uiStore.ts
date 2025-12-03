import { create } from 'zustand'
import type { UserSettings, Notification } from '@/types'

interface UIState {
  // 全局加载状态
  isLoading: boolean
  loadingText: string
  
  // 通知消息
  notifications: Notification[]
  
  // 主题设置
  theme: 'light' | 'dark' | 'auto'
  
  // 用户设置
  settings: UserSettings
  
  // 搜索状态
  searchQuery: string
  isSearchOpen: boolean
  
  // 移动端菜单
  isMobileMenuOpen: boolean
  
  // 操作方法
  setLoading: (loading: boolean, text?: string) => void
  addNotification: (notification: Omit<Notification, 'id' | 'created_at'>) => void
  markNotificationAsRead: (notificationId: string) => void
  clearAllNotifications: () => void
  setTheme: (theme: 'light' | 'dark' | 'auto') => void
  updateSettings: (updates: Partial<UserSettings>) => void
  setSearchQuery: (query: string) => void
  toggleSearch: () => void
  toggleMobileMenu: () => void
  closeMobileMenu: () => void
  
  // 工具方法
  showSuccess: (message: string, title?: string) => void
  showError: (message: string, title?: string) => void
  showWarning: (message: string, title?: string) => void
  showInfo: (message: string, title?: string) => void
}

export const useUIStore = create<UIState>()((set, get) => ({
  isLoading: false,
  loadingText: '',
  notifications: [],
  theme: 'light',
  settings: {
    theme: 'light',
    notifications: {
      email: true,
      push: true,
      sms: false,
    },
    privacy: {
      profileVisible: true,
      readingVisible: false,
    },
  },
  searchQuery: '',
  isSearchOpen: false,
  isMobileMenuOpen: false,
  
  setLoading: (loading, text = '') => set({ isLoading: loading, loadingText: text }),
  
  addNotification: (notification) => {
    const newNotification: Notification = {
      ...notification,
      id: generateId(),
      created_at: new Date().toISOString(),
      is_read: false,
    }
    
    set((state) => ({
      notifications: [newNotification, ...state.notifications]
    }))
  },
  
  markNotificationAsRead: (notificationId) => set((state) => ({
    notifications: state.notifications.map(notification =>
      notification.id === notificationId
        ? { ...notification, is_read: true }
        : notification
    )
  })),
  
  clearAllNotifications: () => set({ notifications: [] }),
  
  setTheme: (theme) => {
    set({ theme })
    // 应用到DOM
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  },
  
  updateSettings: (updates) => set((state) => ({
    settings: { ...state.settings, ...updates }
  })),
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),
  
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  
  showSuccess: (message, title = '成功') => {
    get().addNotification({
      type: 'system',
      title,
      content: message,
      user_id: 'system',
      is_read: false,
    })
  },
  
  showError: (message, title = '错误') => {
    get().addNotification({
      type: 'system',
      title,
      content: message,
      user_id: 'system',
      is_read: false,
    })
  },
  
  showWarning: (message, title = '警告') => {
    get().addNotification({
      type: 'system',
      title,
      content: message,
      user_id: 'system',
      is_read: false,
    })
  },
  
  showInfo: (message, title = '信息') => {
    get().addNotification({
      type: 'system',
      title,
      content: message,
      user_id: 'system',
      is_read: false,
    })
  },
}))

// 辅助函数：生成唯一ID
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}