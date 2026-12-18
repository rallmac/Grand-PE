"use client"
import { createContext, useContext, useEffect, useMemo, useState } from 'react'

function newLineId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID()
  return `cart-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

// Old carts (saved before the ordered flag existed) are treated as new items.
function normalizeItem(item) {
  return {
    ...item,
    lineId: item.lineId || newLineId(),
    ordered: Boolean(item.ordered),
  }
}

function useCartState() {
  const [items, setItems] = useState([])
  useEffect(() => {
    const raw = typeof window !== 'undefined' ? localStorage.getItem('cart') : null
    if (raw) {
      try {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) setItems(parsed.map(normalizeItem))
      } catch {
        localStorage.removeItem('cart')
      }
    }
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
          const incoming = normalizeItem({ ...pending, qty: pending.qty || 1 })
          const existing = prev.find((i) => !i.ordered && String(i.productId) === String(incoming.productId))
          if (existing) {
            return prev.map((i) => i.lineId === existing.lineId ? { ...i, qty: (i.qty || 0) + incoming.qty } : i)
          }
          return [...prev, incoming]
        })
      }
    } catch {
      localStorage.removeItem('pendingAddToCart')
    }
  }, [])

  const addItem = (item) => {
    setItems((prev) => {
      // Never fold a new item into a line that has already been ordered.
      const existing = prev.find((i) => !i.ordered && String(i.productId) === String(item.productId))
      if (existing) {
        return prev.map((i) => i.lineId === existing.lineId ? { ...i, qty: (i.qty || 0) + (item.qty || 1) } : i)
      }
      return [...prev, normalizeItem({ ...item, qty: item.qty || 1 })]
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
  const removeItem = (id) => setItems((prev) => {
    // Prefer the unique line id; fall back to productId for legacy callers.
    if (prev.some((i) => String(i.lineId) === String(id))) {
      return prev.filter((i) => String(i.lineId) !== String(id))
    }
    return prev.filter((i) => String(i.productId) !== String(id))
  })
  const updateQty = (id, qty) => setItems((prev) => {
    const byLine = prev.some((i) => String(i.lineId) === String(id))
    return prev.map((i) => (
      (byLine ? String(i.lineId) === String(id) : String(i.productId) === String(id))
        ? { ...i, qty }
        : i
    ))
  })
  // Mark only the quantities that were actually submitted. Anything added to
  // those lines while the order was in flight stays as a new, orderable line.
  const markOrdered = (entries) => setItems((prev) => {
    if (!entries) return prev.map((i) => ({ ...i, ordered: true }))
    const next = []
    prev.forEach((item) => {
      const entry = entries.find((e) => String(e.lineId) === String(item.lineId))
      if (!entry) {
        next.push(item)
        return
      }
      const orderedQty = Math.min(entry.qty ?? item.qty, item.qty)
      next.push({ ...item, qty: orderedQty, ordered: true })
      const leftover = item.qty - orderedQty
      if (leftover > 0) next.push({ ...item, lineId: newLineId(), qty: leftover, ordered: false })
    })
    return next
  })
  const clear = () => setItems([])

  const orderableItems = useMemo(() => items.filter((i) => !i.ordered), [items])
  const total = useMemo(() => () => orderableItems.reduce((sum, i) => {
    const price = typeof i.price === 'number' ? i.price : Number(i.price)
    return Number.isFinite(price) ? sum + (price * i.qty) : sum
  }, 0), [orderableItems])
  const hasNegotiableItems = useMemo(() => () => orderableItems.some((i) => i.price === 'Negotiable' || i.price === 'negotiable' || !Number.isFinite(typeof i.price === 'number' ? i.price : Number(i.price))), [orderableItems])
  const getOrderableQty = (productId) => orderableItems.reduce(
    (sum, i) => (String(i.productId) === String(productId) ? sum + (i.qty || 0) : sum),
    0
  )

  return {
    items,
    orderableItems,
    addItem,
    removeItem,
    updateQty,
    markOrdered,
    clear,
    total,
    hasNegotiableItems,
    getOrderableQty,
    setPendingAddItem,
    consumePendingAddItem,
  }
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
