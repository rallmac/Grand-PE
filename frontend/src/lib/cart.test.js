import { act, render } from '@testing-library/react'
import { CartProvider, useCart } from './cart'

let cart

function Probe() {
  cart = useCart()
  return null
}

function mount() {
  render(<CartProvider><Probe /></CartProvider>)
}

const productA = { productId: 'a', name: 'Product A', price: 100, image: 'a.png', qty: 1 }
const productB = { productId: 'b', name: 'Product B', price: 200, image: 'b.png', qty: 1 }

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
})

test('checkout marks items as ordered but keeps them in the cart', () => {
  mount()
  act(() => {
    cart.addItem(productA)
    cart.addItem(productB)
  })

  const submitted = cart.orderableItems.map((i) => ({ lineId: i.lineId, qty: i.qty }))
  act(() => cart.markOrdered(submitted))

  expect(cart.items).toHaveLength(2)
  expect(cart.items.every((i) => i.ordered)).toBe(true)
  expect(cart.orderableItems).toHaveLength(0)
})

test('re-adding an ordered product creates a new orderable line, and removing the ordered line keeps the new one', () => {
  mount()
  act(() => cart.addItem(productA))
  act(() => cart.markOrdered(cart.orderableItems.map((i) => ({ lineId: i.lineId, qty: i.qty }))))

  act(() => cart.addItem(productA))

  expect(cart.items).toHaveLength(2)
  expect(cart.items.filter((i) => i.ordered)).toHaveLength(1)
  expect(cart.orderableItems).toHaveLength(1)
  expect(cart.orderableItems[0].productId).toBe('a')

  const orderedLine = cart.items.find((i) => i.ordered)
  act(() => cart.removeItem(orderedLine.lineId))

  expect(cart.items).toHaveLength(1)
  expect(cart.items[0].ordered).toBe(false)
})

test('adding more of a new item merges it into the same orderable line', () => {
  mount()
  act(() => cart.addItem(productA))
  act(() => cart.addItem(productA))

  expect(cart.items).toHaveLength(1)
  expect(cart.items[0].qty).toBe(2)
})

test('only the submitted quantity becomes ordered if more is added mid-checkout', () => {
  mount()
  act(() => cart.addItem({ ...productA, qty: 1 }))

  const submitted = cart.orderableItems.map((i) => ({ lineId: i.lineId, qty: i.qty }))
  act(() => cart.addItem(productA)) // qty becomes 2 before the order completes
  act(() => cart.markOrdered(submitted))

  const ordered = cart.items.filter((i) => i.ordered)
  const orderable = cart.orderableItems
  expect(ordered).toHaveLength(1)
  expect(ordered[0].qty).toBe(1)
  expect(orderable).toHaveLength(1)
  expect(orderable[0].qty).toBe(1)
})

test('old carts without an ordered flag are treated as new items', () => {
  localStorage.setItem('cart', JSON.stringify([{ ...productA }]))
  mount()

  expect(cart.items).toHaveLength(1)
  expect(cart.orderableItems).toHaveLength(1)
  expect(cart.getOrderableQty('a')).toBe(1)
})
