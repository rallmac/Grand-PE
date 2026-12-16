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

  const addItem = (item) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === item.productId)
      if (existing) return prev.map((i) => i.productId === item.productId ? { ...i, qty: i.qty + item.qty } : i)
      return [...prev, item]
    })
  }
  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.productId !== id))
  const updateQty = (id, qty) => setItems((prev) => prev.map((i) => i.productId === id ? { ...i, qty } : i))
  const clear = () => setItems([])
  const total = useMemo(() => () => items.reduce((sum, i) => {
    const price = typeof i.price === 'number' ? i.price : Number(i.price)
    return Number.isFinite(price) ? sum + (price * i.qty) : sum
  }, 0), [items])
  const hasNegotiableItems = useMemo(() => () => items.some((i) => i.price === 'Negotiable' || i.price === 'negotiable' || !Number.isFinite(typeof i.price === 'number' ? i.price : Number(i.price))), [items])

  return { items, addItem, removeItem, updateQty, clear, total, hasNegotiableItems }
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
