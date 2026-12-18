'use client'

import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../lib/cart'
import { getToken } from '../lib/auth'

function formatPrice(price) {
  if (price === 'Negotiable' || price === 'negotiable') return 'Negotiable'
  const num = typeof price === 'number' ? price : Number(price)
  if (Number.isFinite(num)) return `₦${num.toLocaleString('en-NG')}`
  if (price === null || price === undefined || price === '') return 'Negotiable'
  return String(price)
}

function getNumericPrice(price) {
  if (typeof price === 'number' && Number.isFinite(price)) return price
  const num = Number(price)
  return Number.isFinite(num) ? num : null
}

export default function Cart() {
  const { items, orderableItems, removeItem, updateQty, markOrdered, clear } = useCart()
  const [checkingOut, setCheckingOut] = useState(false)
  const [checkoutError, setCheckoutError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const cartCount = items.reduce((sum, item) => sum + (item.qty || 0), 0)
  const orderedLineCount = items.length - orderableItems.length
  const numericSubtotal = orderableItems.reduce((sum, item) => {
    const price = getNumericPrice(item.price)
    return price !== null ? sum + price * (item.qty || 0) : sum
  }, 0)

  const hasNegotiableItems = orderableItems.some((item) => getNumericPrice(item.price) === null)
  const totalCount = orderableItems.reduce((sum, item) => sum + (item.qty || 0), 0)

  const buildWhatsAppUrl = () => {
    const lines = orderableItems.map((item, index) => {
      const qty = item.qty || 0
      const unitPrice = formatPrice(item.price)
      const numeric = getNumericPrice(item.price)
      const lineTotal = numeric !== null ? `₦${(numeric * qty).toLocaleString('en-NG')}` : 'Negotiable'
      return `${index + 1}. ${item.name}\n   Qty: ${qty}\n   Unit Price: ${unitPrice}\n   Line Total: ${lineTotal}`
    })

    const subtotalText = hasNegotiableItems
      ? `₦${numericSubtotal.toLocaleString('en-NG')} + Negotiable item(s)`
      : `₦${numericSubtotal.toLocaleString('en-NG')}`

    const message = [
      'Hello Grand-PE, I would like to place an order.',
      '',
      'Order details:',
      ...lines,
      '',
      `Subtotal: ${subtotalText}`,
      `Total items: ${totalCount}`,
      '',
      'Please confirm availability and delivery details. Thank you.',
    ].join('\n')

    const phone = '2348064013822'
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
  }

  const handleCheckout = async () => {
    if (orderableItems.length === 0 || checkingOut) return
    setCheckoutError('')
    const submittedLines = orderableItems.map((item) => ({
      lineId: item.lineId || item.productId,
      qty: item.qty || 1,
    }))

    const token = getToken()
    if (!token) {
      // Require login before checkout; return to cart after sign-in
      navigate(`/signin?redirect=${encodeURIComponent(location.pathname + location.search)}`)
      return
    }

    setCheckingOut(true)
    const apiBase = process.env.REACT_APP_API_URL
    try {
      // Save order to database, then send to WhatsApp
      if (!apiBase) {
        throw new Error('Checkout service is not configured (missing API URL).')
      }

      // Only new (not yet ordered) items go into this order.
      const payload = {
        items: orderableItems.map((item) => ({
          product: String(item.productId),
          quantity: item.qty || 1,
          name: item.name,
          image: item.image,
          price: item.price,
        })),
      }

      const res = await fetch(`${apiBase}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      })

      if (res.status === 401) {
        navigate(`/signin?redirect=${encodeURIComponent(location.pathname + location.search)}`)
        return
      }

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        const msg = Array.isArray(data?.message) ? data.message[0] : (data?.message || 'Could not save your order. Please try again.')
        throw new Error(msg)
      }

      // Send to WhatsApp, then flag just these lines as ordered. They stay in
      // the cart until the user removes them; re-adding a product creates a
      // fresh line that can be ordered again.
      const url = buildWhatsAppUrl()
      window.open(url, '_blank', 'noopener,noreferrer')
      markOrdered(submittedLines)
    } catch (err) {
      console.error('Checkout failed:', err)
      setCheckoutError(err.message || 'Checkout failed. Please try again.')
    } finally {
      setCheckingOut(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4 py-8 sm:px-6 sm:py-12">

      {/* CARD */}
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-sm p-4 sm:p-6">

        {/* HEADER */}
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl sm:text-2xl font-bold text-[#265073]">
            Shopping Cart
          </h2>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clear}
              className="text-sm text-gray-500 hover:text-red-600 transition"
            >
              Clear cart
            </button>
          )}
        </div>
        <p className="mt-1 text-sm text-gray-500">
          {cartCount} {cartCount === 1 ? 'item' : 'items'} in cart
          {orderedLineCount > 0 && (
            <span> · {orderedLineCount} {orderedLineCount === 1 ? 'line' : 'lines'} already ordered</span>
          )}
        </p>

        {/* PRODUCTS */}
        {items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-6 py-10 text-center">
            <p className="text-gray-700 font-medium">Your cart is empty</p>
            <p className="mt-1 text-sm text-gray-500">Add products from the products page to see them here.</p>
            <a
              href="/all-products"
              className="mt-5 inline-flex items-center justify-center rounded-md bg-[#265073] px-4 py-2 text-sm font-medium text-white hover:bg-[#1f3e59] transition"
            >
              Browse products
            </a>
          </div>
        ) : (
          <div className="mt-6 sm:mt-8 space-y-6">
            {items.map((product) => {
              const lineTotal = (() => {
                const numeric = getNumericPrice(product.price)
                return numeric !== null ? numeric * (product.qty || 0) : null
              })()

              return (
                <div
                  key={product.lineId || product.productId}
                  className="flex flex-col sm:flex-row gap-4 border-b border-gray-200 pb-4"
                >

                  {/* IMAGE */}
                  <img
                    src={product.image || '/images/grand_pe_solar.png'}
                    alt={product.name}
                    className="w-full sm:w-24 h-40 sm:h-24 object-cover rounded-md border border-gray-200 bg-gray-50"
                  />

                  {/* INFO */}
                  <div className="flex flex-1 flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-gray-900 font-medium text-base sm:text-lg">
                            {product.name}
                          </h3>
                          {product.ordered && (
                            <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                              Ordered
                            </span>
                          )}
                        </div>
                        <p className="text-gray-500 text-sm mt-1">
                          Price: {formatPrice(product.price)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(product.lineId || product.productId)}
                        className="text-sm text-gray-500 hover:text-red-600 transition"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-500">Qty</span>
                          <div className="inline-flex items-center rounded-md border border-gray-200 overflow-hidden">
                            <button
                              type="button"
                              disabled={product.ordered}
                              onClick={() => updateQty(product.lineId || product.productId, Math.max(1, (product.qty || 1) - 1))}
                              className="px-3 py-1.5 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                              aria-label={`Decrease quantity for ${product.name}`}
                            >
                              -
                            </button>
                            <span className="px-3 py-1.5 text-sm font-medium text-gray-900 min-w-[40px] text-center">
                              {product.qty || 0}
                            </span>
                            <button
                              type="button"
                              disabled={product.ordered}
                              onClick={() => updateQty(product.lineId || product.productId, (product.qty || 0) + 1)}
                              className="px-3 py-1.5 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                              aria-label={`Increase quantity for ${product.name}`}
                            >
                              +
                            </button>
                          </div>
                        </div>
                        {product.ordered && (
                          <p className="mt-1 text-xs text-green-700">
                            Part of a placed order. Add this product again to order more.
                          </p>
                        )}
                      </div>

                      <div className="text-left sm:text-right">
                        <p className="text-xs text-gray-500">{product.ordered ? 'Ordered total' : 'Line total'}</p>
                        <p className={`font-semibold ${product.ordered ? 'text-green-700' : 'text-[#265073]'}`}>
                          {lineTotal !== null ? `₦${lineTotal.toLocaleString('en-NG')}` : 'Negotiable'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* FOOTER */}
        <div className="mt-6 border-t border-gray-200 pt-6">

          {orderableItems.length > 0 && (
            <>
              <div className="flex justify-between text-gray-900 font-medium text-sm sm:text-base">
                <span>Subtotal (new items)</span>
                <span>
                  {hasNegotiableItems
                    ? `₦${numericSubtotal.toLocaleString('en-NG')} + Negotiable item(s)`
                    : `₦${numericSubtotal.toLocaleString('en-NG')}`}
                </span>
              </div>

              <p className="text-gray-500 text-xs sm:text-sm mt-1">
                {hasNegotiableItems
                  ? 'Some items are negotiable, so the final total will be confirmed during checkout.'
                  : 'Shipping and taxes calculated at checkout.'}
              </p>
            </>
          )}

          {checkoutError && (
            <p className="mt-3 text-sm text-red-600">{checkoutError}</p>
          )}

          {/* CHECKOUT BUTTON */}
          <button
            type="button"
            onClick={handleCheckout}
            className="mt-6 w-full bg-[#265073] hover:bg-[#1f3e59] transition text-white py-2.5 sm:py-3 rounded-md font-medium text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={orderableItems.length === 0 || checkingOut}
          >
            {checkingOut
              ? 'Placing order...'
              : orderableItems.length > 0
                ? 'Checkout on WhatsApp'
                : orderedLineCount > 0
                  ? 'Add a new item to checkout'
                  : 'Checkout on WhatsApp'}
          </button>

          <p className="mt-3 text-xs text-gray-500 text-center">
            {orderedLineCount > 0
              ? 'Ordered items stay in your cart until you remove them. Add a new item to place another order.'
              : 'You’ll be asked to sign in before checkout. Your order is saved and then sent to WhatsApp.'}
          </p>

        </div>

      </div>
    </div>
  )
}
