import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../lib/cart'
import { isLoggedIn } from '../lib/auth'
import ProductDetailsModal from './ProductDetailsModal'

function formatPrice(price) {
  if (price === 'Negotiable' || price === 'negotiable' || price === undefined || price === null || price === '') return 'Negotiable'
  const num = typeof price === 'number' ? price : Number(String(price).replace(/[^0-9.-]/g, ''))
  if (Number.isFinite(num) && num > 0) return `NGN ${num.toLocaleString('en-NG')}`
  return 'Negotiable'
}

export default function FeaturedProduct({ product }) {
  const { items, addItem, setPendingAddItem } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  const [open, setOpen] = useState(false)

  if (!product) return null

  const productId = String(product.id || product._id || product.name || 'featured-product')
  const cartQty = items.find((i) => String(i.productId) === productId)?.qty || 0

  const handleAddToCart = (p) => {
    const cartItem = {
      productId,
      name: p.name,
      price: p.price ?? 'Negotiable',
      image: p.image,
      qty: 1,
      category: p.category || 'Solar Product',
    }
    if (!isLoggedIn()) {
      setPendingAddItem(cartItem)
      navigate(`/signin?redirect=${encodeURIComponent(location.pathname + location.search)}`)
      return
    }
    addItem(cartItem)
  }

  return (
    <section className="mx-auto max-w-[1440px] px-4 sm:px-6 py-8">
      <div className="bg-[#f6f8fb] rounded-2xl p-6 sm:p-8 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex flex-col items-center gap-4 text-left"
            aria-label={`View details for ${product.name}`}
          >
            <div className="text-sm font-semibold text-[#265073] self-start">{product.brand || 'Grand-PE Solar'}</div>
            <div className="relative w-full aspect-square max-w-md mx-auto bg-white rounded-2xl p-4 shadow-sm">
              <img src={product.image} alt={product.name} className="object-contain w-full h-full" />
            </div>
            <span className="text-xs text-neutral-500 self-start">Click image to view details</span>
          </button>

          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#265073]">Featured Solar Product</p>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold leading-tight text-neutral-900">
              {product.name}
            </h2>

            <div className="text-2xl font-bold text-neutral-900">
              {formatPrice(product.price)}
            </div>

            <div className="space-y-3">
              <div className="font-semibold">Key Features:</div>
              <div className="space-y-1 text-sm text-neutral-700">
                {(product.specs || []).map((spec, idx) => (
                  <div key={idx} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#265073] flex-shrink-0" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-sm leading-6 text-neutral-600">
              {product.description || 'Reliable Grand-PE solar solution built for Nigerian homes and businesses. View details for specs and ordering options.'}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleAddToCart(product)}
                className="inline-flex items-center justify-center bg-[#265073] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#1f3e59] transition-colors"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex items-center justify-center border border-[#265073] text-[#265073] px-8 py-3 rounded-full font-semibold hover:bg-[#265073]/5 transition-colors"
              >
                View Details
              </button>
              {cartQty > 0 && <span className="text-sm text-neutral-500">In cart: <span className="font-semibold text-neutral-800">{cartQty}</span></span>}
            </div>
          </div>
        </div>
      </div>

      {open && (
        <ProductDetailsModal
          product={{ ...product, category: product.category || 'Solar Product' }}
          onClose={() => setOpen(false)}
          onAddToCart={handleAddToCart}
          cartQty={cartQty}
        />
      )}
    </section>
  )
}
