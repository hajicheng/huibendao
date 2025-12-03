import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, PictureBook } from '@/types'

interface CartState {
  items: CartItem[]
  isOpen: boolean
  
  // 操作方法
  addItem: (book: PictureBook, quantity?: number) => void
  removeItem: (bookId: string) => void
  updateQuantity: (bookId: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  openCart: () => void
  closeCart: () => void
  
  // 计算属性
  totalItems: () => number
  totalPrice: () => number
  getItemQuantity: (bookId: string) => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      
      addItem: (book, quantity = 1) => {
        const items = get().items
        const existingItem = items.find(item => item.book_id === book.id)
        
        if (existingItem) {
          // 如果已存在，增加数量
          set({
            items: items.map(item =>
              item.book_id === book.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          })
        } else {
          // 新商品，添加到购物车
          set({
            items: [...items, { book_id: book.id, quantity, book }]
          })
        }
      },
      
      removeItem: (bookId) => {
        set({
          items: get().items.filter(item => item.book_id !== bookId)
        })
      },
      
      updateQuantity: (bookId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(bookId)
          return
        }
        
        set({
          items: get().items.map(item =>
            item.book_id === bookId
              ? { ...item, quantity }
              : item
          )
        })
      },
      
      clearCart: () => set({ items: [] }),
      
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      
      openCart: () => set({ isOpen: true }),
      
      closeCart: () => set({ isOpen: false }),
      
      totalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },
      
      totalPrice: () => {
        return get().items.reduce((total, item) => {
          return total + (item.quantity * (item.book?.price || 0))
        }, 0)
      },
      
      getItemQuantity: (bookId) => {
        const item = get().items.find(item => item.book_id === bookId)
        return item?.quantity || 0
      },
    }),
    {
      name: 'huiben-cart',
      partialize: (state) => ({
        items: state.items.map(item => ({
          book_id: item.book_id,
          quantity: item.quantity
          // 不持久化book对象，避免数据冗余
        }))
      }),
    }
  )
)