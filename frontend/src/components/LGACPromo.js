'use client'

import { ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../lib/cart'
import { isLoggedIn } from '../lib/auth'
import ProductDetailsModal from './ProductDetailsModal'

const solarPromotions = [
  {
    id: 'promo-it-6kw',
    name: 'ITEL 6KW Hybrid Inverter',
    price: 'Negotiable',
    image: '/images/itel/ITEL 6KW Hybrid Inverter.png',
    category: 'Inverters',
    description: 'Efficient hybrid inverter for medium homes. Manage solar, battery, and grid power with confidence.',
  },
  {
    id: 'promo-it-10kwh',
    name: 'ITEL 10KWH 48V Battery',
    price: 'Negotiable',
    image: '/images/itel/ITEL 10KWH 48V Battery.png',
    category: 'Batteries',
    description: 'High-performance lithium storage for longer backup and dependable daily energy use.',
  },
  {
    id: 'promo-it-620w',
    name: 'Itel 620W PV Panel',
    price: 'Negotiable',
    image: '/images/itel/Itel 620W PV Panel.png',
    category: 'Solar Panels',
    description: 'High-wattage panel built to deliver strong solar generation for home and commercial systems.',
  },
  {
    id: 'promo-it-4kw',
    name: 'ITEL 4KW Hybrid Inverter',
    price: 'Negotiable',
    image: '/images/itel/ITEL 4KW Hybrid Inverter.png',
    category: 'Inverters',
    description: 'Reliable 4kW inverter option for essential loads and smart solar power usage.',
  },
  {
    id: 'promo-it-5kwh',
    name: 'ITEL 5KWH 48V Battery',
    price: 'Negotiable',
    image: '/images/itel/ITEL 5KWH 48V Battery.png',
    category: 'Batteries',
    description: 'Compact lithium battery storage that fits neatly into scalable Grand-PE solar installations.',
  },
  {
    id: 'promo-it-power-go',
    name: 'ITEL Power Go',
    price: 'Negotiable',
    image: '/images/itel/ITEL Power Go.png',
    category: 'Portable Power',
    description: 'Portable power solution for devices and light backup when you need energy on the move.',
  },
]

function formatNGN(price) {
  if (price === 'Negotiable' || price === 'negotiable' || price === undefined || price === null || price === '') return 'Negotiable'
  const num = typeof price === 'number' ? price : Number(String(price).replace(/[^0-9.-]/g, ''))
  if (Number.isFinite(num) && num > 0) return `NGN ${num.toLocaleString('en-NG')}`
  return 'Negotiable'
}

export default function LGACPromo() {
  const { items, addItem, setPendingAddItem } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  const [selected, setSelected] = useState(null)
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', loop: false, containScroll: 'trimSnaps' })
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setCanPrev(emblaApi.canScrollPrev())
    setCanNext(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi, onSelect])

  const getQty = (id) => items.find((i) => String(i.productId) === String(id))?.qty || 0
  const handleAddToCart = (item) => {
    const cartItem = {
      productId: item.id,
      name: item.name,
      price: item.price ?? 'Negotiable',
      image: item.image,
      qty: 1,
      category: item.category || 'Solar Product',
    }
    if (!isLoggedIn()) {
      setPendingAddItem(cartItem)
      navigate(`/signin?redirect=${encodeURIComponent(location.pathname + location.search)}`)
      return
    }
    addItem(cartItem)
  }

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#265073]">Grand-PE Solar Deals</p>
          <h2 className="font-display text-xl text-[#1b1b1b] mt-1">Popular Solar Picks</h2>
        </div>
      </div>
      <div className="relative overflow-clip">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex items-start">
            {solarPromotions.map((item) => (
              <div key={item.id} className="mr-[16px] w-[260px] shrink-0 sm:w-[300px] lg:mr-[24px] lg:w-[320px]">
                <div className="overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm">
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="block w-full bg-[#f6f8fb] p-4"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                      <img src={item.image} alt={item.name} className="object-contain w-full h-full transition-transform duration-300 hover:scale-[1.03]" />
                    </div>
                  </button>
                  <div className="p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#265073]">{item.category}</p>
                    <button type="button" onClick={() => setSelected(item)} className="mt-1 text-left">
                      <h3 className="text-sm sm:text-base font-semibold text-neutral-900 line-clamp-2 hover:text-[#265073]">{item.name}</h3>
                    </button>
                    <p className="mt-2 text-sm font-medium text-[#265073]">{formatNGN(item.price)}</p>
                    <button
                      type="button"
                      onClick={() => handleAddToCart(item)}
                      className="mt-3 inline-flex w-full items-center justify-center rounded-full border border-[#1b1b1b] px-4 py-2.5 text-sm font-medium text-[#1b1b1b] hover:bg-[#265073] hover:text-white hover:border-[#265073] transition-colors"
                    >
                      Add To Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => emblaApi?.scrollPrev()}
          disabled={!canPrev}
          aria-label="Previous"
          className="absolute left-[10px] top-1/2 z-10 flex size-[40px] -translate-y-1/2 items-center justify-center rounded-full bg-[#265073] text-white disabled:opacity-40"
        >
          <ChevronRight className="h-[14px] w-[14px] rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => emblaApi?.scrollNext()}
          disabled={!canNext}
          aria-label="Next"
          className="absolute right-[10px] top-1/2 z-10 flex size-[40px] -translate-y-1/2 items-center justify-center rounded-full bg-[#265073] text-white disabled:opacity-40"
        >
          <ChevronRight className="h-[14px] w-[14px]" />
        </button>
      </div>

      {selected && (
        <ProductDetailsModal
          product={selected}
          onClose={() => setSelected(null)}
          onAddToCart={handleAddToCart}
          cartQty={getQty(selected.id)}
        />
      )}
    </section>
  )
}
