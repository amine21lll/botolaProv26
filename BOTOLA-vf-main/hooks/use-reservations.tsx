'use client'

import { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react'
import { CartItem } from '@/lib/types'

export interface ReservationOrder {
  id: string
  items: CartItem[]
  totalPrice: number
  customer: {
    name: string
    email: string
    phone: string
  }
  createdAt: string
  status: 'confirmed' | 'cancelled'
}

interface ReservationsContextType {
  reservations: ReservationOrder[]
  addReservation: (order: Omit<ReservationOrder, 'status'>) => void
  getReservationById: (id: string) => ReservationOrder | undefined
  cancelReservation: (id: string) => void
  getAllTickets: () => { order: ReservationOrder; item: CartItem; ticketIndex: number }[]
}

const ReservationsContext = createContext<ReservationsContextType | undefined>(undefined)

const STORAGE_KEY = 'botola_reservations'

// Generate some demo reservations for display purposes
function getInitialReservations(): ReservationOrder[] {
  if (typeof window === 'undefined') return []
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch {
      return []
    }
  }
  return []
}

export function ReservationsProvider({ children }: { children: ReactNode }) {
  const [reservations, setReservations] = useState<ReservationOrder[]>([])

  useEffect(() => {
    setReservations(getInitialReservations())
  }, [])

  const persist = useCallback((updated: ReservationOrder[]) => {
    setReservations(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  }, [])

  const addReservation = useCallback((order: Omit<ReservationOrder, 'status'>) => {
    setReservations(prev => {
      const updated = [{ ...order, status: 'confirmed' as const }, ...prev]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])

  const getReservationById = useCallback((id: string) => {
    return reservations.find(r => r.id === id)
  }, [reservations])

  const cancelReservation = useCallback((id: string) => {
    setReservations(prev => {
      const updated = prev.map(r => r.id === id ? { ...r, status: 'cancelled' as const } : r)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])

  const getAllTickets = useCallback(() => {
    const tickets: { order: ReservationOrder; item: CartItem; ticketIndex: number }[] = []
    reservations
      .filter(r => r.status === 'confirmed')
      .forEach(order => {
        order.items.forEach(item => {
          for (let i = 0; i < item.quantity; i++) {
            tickets.push({ order, item, ticketIndex: i })
          }
        })
      })
    return tickets
  }, [reservations])

  return (
    <ReservationsContext.Provider value={{
      reservations,
      addReservation,
      getReservationById,
      cancelReservation,
      getAllTickets
    }}>
      {children}
    </ReservationsContext.Provider>
  )
}

export function useReservations() {
  const context = useContext(ReservationsContext)
  if (context === undefined) {
    throw new Error('useReservations must be used within a ReservationsProvider')
  }
  return context
}
