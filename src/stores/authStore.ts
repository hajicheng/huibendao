import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, Child, CartItem, UserSettings } from '@/types'

interface AuthState {
  user: User | null
  children: Child[]
  isAuthenticated: boolean
  isLoading: boolean
  login: (user: User) => void
  logout: () => void
  setUser: (user: User | null) => void
  setChildren: (children: Child[]) => void
  addChild: (child: Child) => void
  updateChild: (childId: string, updates: Partial<Child>) => void
  removeChild: (childId: string) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      children: [],
      isAuthenticated: false,
      isLoading: false,
      
      login: (user) => set({ user, isAuthenticated: true }),
      
      logout: () => set({ user: null, children: [], isAuthenticated: false }),
      
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      
      setChildren: (children) => set({ children }),
      
      addChild: (child) => set((state) => ({ 
        children: [...state.children, child] 
      })),
      
      updateChild: (childId, updates) => set((state) => ({
        children: state.children.map(child => 
          child.id === childId ? { ...child, ...updates } : child
        )
      })),
      
      removeChild: (childId) => set((state) => ({
        children: state.children.filter(child => child.id !== childId)
      })),
    }),
    {
      name: 'huiben-auth',
      partialize: (state) => ({
        user: state.user,
        children: state.children,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)