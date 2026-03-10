'use client'

import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import { CartItem, Match } from '@/lib/types'

interface CartContextType {
  items: CartItem[]
  addItem: (match: Match, sectionId: string, sectionName: string, quantity: number, price: number) => void
  removeItem: (matchId: string, sectionId: string) => void
  updateQuantity: (matchId: string, sectionId: string, quantity: number) => void
  clearCart: () => void
  totalItems: number
  totalPrice: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const addItem = useCallback((match: Match, sectionId: string, sectionName: string, quantity: number, price: number) => {
    setItems(prev => {
      const existingIndex = prev.findIndex(
        item => item.matchId === match.id && item.sectionId === sectionId
      )
      
      if (existingIndex >= 0) {
        const updated = [...prev]
        updated[existingIndex].quantity += quantity
        return updated
      }
      
      return [...prev, {
        matchId: match.id,
        match,
        sectionId,
        sectionName,
        quantity,
        price
      }]
    })
  }, [])

  const removeItem = useCallback((matchId: string, sectionId: string) => {
    setItems(prev => prev.filter(
      item => !(item.matchId === matchId && item.sectionId === sectionId)
    ))
  }, [])

  const updateQuantity = useCallback((matchId: string, sectionId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(matchId, sectionId)
      return
    }
    
    setItems(prev => prev.map(item => 
      item.matchId === matchId && item.sectionId === sectionId
        ? { ...item, quantity }
        : item
    ))
  }, [removeItem])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  return (
    <CartContext.Provider value={{
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      totalItems,
      totalPrice
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
