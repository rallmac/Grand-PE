"use client"
import { createContext, useContext, useEffect, useMemo, useState } from 'react'

function useCartState() {
  const [items, setItems] = useState([])
  useEffect(() => {
    const raw = typeof window !== 'undefined' ? localStorage.getItem('cart') : null
    if (raw) setItems(JSON.parse(raw))
  }, [])
  useEffect(() => {
    if (typeof window !== 'undefined') localStorage.setItem('cart', JSON.stringify(items))
  }, [items])

  // After login redirect, auto-add any item the user tried to add while logged out.
  useEffect(() => {
    const token = typeof window !== 'undefined' && (localStorage.getItem('token') || sessionStorage.getItem('token'))
    if (!token) return
    const raw = localStorage.getItem('pendingAddToCart')
    if (!raw) return
    try {
      const pending = JSON.parse(raw)
      if (pending && pending.productId) {
        localStorage.removeItem('pendingAddToCart')
        setItems((prev) => {
          const existing = prev.find((i) => i.productId === pending.productId)
          if (existing) return prev.map((i) => i.productId === pending.productId ? { ...i, qty: i.qty + (pending.qty || 1) } : i)
          return [...prev, { ...pending, qty: pending.qty || 1 }]
        })
      }
    } catch {
      localStorage.removeItem('pendingAddToCart')
    }
  }, [])

  const addItem = (item) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === item.productId)
      if (existing) return prev.map((i) => i.productId === item.productId ? { ...i, qty: i.qty + item.qty } : i)
      return [...prev, item]
    })
  }
  const setPendingAddItem = (item) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('pendingAddToCart', JSON.stringify(item))
    }
  }
  const consumePendingAddItem = () => {
    if (typeof window === 'undefined') return null
    const raw = localStorage.getItem('pendingAddToCart')
    if (!raw) return null
    localStorage.removeItem('pendingAddToCart')
    try { return JSON.parse(raw) } catch { return null }
  }
  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.productId !== id))
  const updateQty = (id, qty) => setItems((prev) => prev.map((i) => i.productId === id ? { ...i, qty } : i))
  const clear = () => setItems([])
  const total = useMemo(() => () => items.reduce((sum, i) => {
    const price = typeof i.price === 'number' ? i.price : Number(i.price)
    return Number.isFinite(price) ? sum + (price * i.qty) : sum
  }, 0), [items])
  const hasNegotiableItems = useMemo(() => () => items.some((i) => i.price === 'Negotiable' || i.price === 'negotiable' || !Number.isFinite(typeof i.price === 'number' ? i.price : Number(i.price))), [items])

  return { items, addItem, removeItem, updateQty, clear, total, hasNegotiableItems, setPendingAddItem, consumePendingAddItem }
}

const CartContext = createContext(null)
export function CartProvider({ children }) {
  const value = useCartState()
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
