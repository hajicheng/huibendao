import { create } from 'zustand'
import type { ReadingRecord, ReadingStats, Achievement } from '@/types'

interface ReadingState {
  records: ReadingRecord[]
  stats: ReadingStats
  achievements: Achievement[]
  isLoading: boolean
  
  // 操作方法
  setRecords: (records: ReadingRecord[]) => void
  addRecord: (record: ReadingRecord) => void
  updateRecord: (recordId: string, updates: Partial<ReadingRecord>) => void
  deleteRecord: (recordId: string) => void
  
  // 统计相关
  updateStats: (stats: ReadingStats) => void
  calculateStats: () => ReadingStats
  
  // 成就相关
  setAchievements: (achievements: Achievement[]) => void
  unlockAchievement: (achievementId: string) => void
  checkAchievements: () => void
  
  // 阅读相关
  startReading: (bookId: string, childId?: string) => void
  finishReading: (bookId: string, duration: number, progress: number) => void
  
  // 打卡相关
  checkInToday: (childId?: string) => boolean
  getReadingStreak: () => number
  getTodayRecord: () => ReadingRecord | undefined
}

export const useReadingStore = create<ReadingState>()((set, get) => ({
  records: [],
  stats: {
    totalBooks: 0,
    totalTime: 0,
    totalDays: 0,
    currentStreak: 0,
    longestStreak: 0,
    averageTime: 0,
    completedBooks: 0,
    monthlyGoal: 20, // 默认月度目标20本书
    monthlyProgress: 0,
  },
  achievements: [],
  isLoading: false,
  
  setRecords: (records) => set({ records }),
  
  addRecord: (record) => set((state) => ({ 
    records: [record, ...state.records] 
  })),
  
  updateRecord: (recordId, updates) => set((state) => ({
    records: state.records.map(record =>
      record.id === recordId ? { ...record, ...updates } : record
    )
  })),
  
  deleteRecord: (recordId) => set((state) => ({
    records: state.records.filter(record => record.id !== recordId)
  })),
  
  updateStats: (stats) => set({ stats }),
  
  calculateStats: () => {
    const { records } = get()
    
    const totalBooks = records.length
    const totalTime = records.reduce((sum, record) => sum + record.read_duration, 0)
    const completedBooks = records.filter(record => record.is_completed).length
    const totalDays = new Set(records.map(record => record.read_date)).size
    const averageTime = totalBooks > 0 ? Math.round(totalTime / totalBooks) : 0
    
    // 计算连续阅读天数（简化版本）
    const sortedDates = [...new Set(records.map(record => record.read_date))].sort()
    let currentStreak = 0
    let longestStreak = 0
    let tempStreak = 0
    
    const today = new Date().toISOString().split('T')[0]
    
    for (let i = sortedDates.length - 1; i >= 0; i--) {
      const date = new Date(sortedDates[i])
      const prevDate = i > 0 ? new Date(sortedDates[i - 1]) : null
      
      if (i === sortedDates.length - 1) {
        // 从最近的一天开始
        const daysDiff = Math.floor((new Date(today).getTime() - date.getTime()) / (1000 * 60 * 60 * 24))
        if (daysDiff <= 1) {
          tempStreak = 1
        }
      } else if (prevDate) {
        const daysDiff = Math.floor((date.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24))
        if (daysDiff === 1) {
          tempStreak++
        } else {
          longestStreak = Math.max(longestStreak, tempStreak)
          tempStreak = 1
        }
      }
    }
    
    longestStreak = Math.max(longestStreak, tempStreak)
    currentStreak = sortedDates.includes(today) ? tempStreak : 0
    
    // 计算月度进度（简化版本）
    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()
    const monthlyRecords = records.filter(record => {
      const recordDate = new Date(record.read_date)
      return recordDate.getMonth() === currentMonth && recordDate.getFullYear() === currentYear
    })
    const monthlyProgress = monthlyRecords.length
    
    return {
      totalBooks,
      totalTime,
      totalDays,
      currentStreak,
      longestStreak,
      averageTime,
      completedBooks,
      monthlyGoal: get().stats.monthlyGoal,
      monthlyProgress,
    }
  },
  
  setAchievements: (achievements) => set({ achievements }),
  
  unlockAchievement: (achievementId) => set((state) => ({
    achievements: state.achievements.map(achievement =>
      achievement.id === achievementId
        ? { ...achievement, unlocked: true, unlockedAt: new Date().toISOString() }
        : achievement
    )
  })),
  
  checkAchievements: () => {
    const { stats, achievements } = get()
    
    achievements.forEach(achievement => {
      if (!achievement.unlocked) {
        let shouldUnlock = false
        
        switch (achievement.type) {
          case 'count':
            shouldUnlock = stats.totalBooks >= achievement.requirement
            break
          case 'streak':
            shouldUnlock = stats.currentStreak >= achievement.requirement
            break
          case 'time':
            shouldUnlock = stats.totalTime >= achievement.requirement
            break
          case 'completion':
            shouldUnlock = stats.completedBooks >= achievement.requirement
            break
        }
        
        if (shouldUnlock) {
          get().unlockAchievement(achievement.id)
        }
      }
    })
  },
  
  startReading: (bookId, childId) => {
    // 这里可以添加开始阅读的逻辑，比如记录开始时间
    console.log(`开始阅读: bookId=${bookId}, childId=${childId}`)
  },
  
  finishReading: (bookId, duration, progress) => {
    const { user } = useAuthStore.getState()
    if (!user) return
    
    const newRecord: ReadingRecord = {
      id: generateId(),
      user_id: user.id,
      book_id: bookId,
      read_duration: duration,
      progress,
      read_date: new Date().toISOString().split('T')[0],
      is_completed: progress >= 100,
      created_at: new Date().toISOString(),
    }
    
    get().addRecord(newRecord)
    
    // 更新统计
    const newStats = get().calculateStats()
    get().updateStats(newStats)
    
    // 检查成就
    get().checkAchievements()
  },
  
  checkInToday: (childId) => {
    const today = new Date().toISOString().split('T')[0]
    const todayRecord = get().records.find(record => 
      record.read_date === today && (!childId || record.child_id === childId)
    )
    return !!todayRecord
  },
  
  getReadingStreak: () => {
    return get().stats.currentStreak
  },
  
  getTodayRecord: () => {
    const today = new Date().toISOString().split('T')[0]
    return get().records.find(record => record.read_date === today)
  },
}))

// 辅助函数：生成唯一ID
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// 导入认证store（避免循环依赖）
import { useAuthStore } from './authStore'