"use client"

import { ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../lib/cart'
import { isLoggedIn } from '../lib/auth'
import ProductDetailsModal from './ProductDetailsModal'

const featuredItems = [
  {
    id: 'solar-it-12kw-hybrid-inverter',
    name: 'ITEL 12KW Hybrid Inverter',
    price: 'Negotiable',
    image: '/images/itel/ITEL 12KW Hybrid Inverter.png',
    category: 'Inverters',
    description: 'High-capacity hybrid inverter designed for large homes and small businesses. Supports seamless solar/grid power management for stable, efficient energy supply.',
  },
  {
    id: 'solar-it-10kwh-battery',
    name: 'ITEL 10KWH 48V Battery',
    price: 'Negotiable',
    image: '/images/itel/ITEL 10KWH 48V Battery.png',
    category: 'Batteries',
    description: 'Reliable lithium battery storage built for long backup time and consistent performance. Ideal for pairing with Grand-PE hybrid inverter systems.',
  },
  {
    id: 'solar-it-620w-panel',
    name: 'Itel 620W PV Panel',
    price: 'Negotiable',
    image: '/images/itel/Itel 620W PV Panel.png',
    category: 'Solar Panels',
    description: 'High-output solar panel engineered for strong daily generation. A solid choice for residential and commercial solar installations.',
  },
  {
    id: 'solar-it-5kwh-48v-battery',
    name: 'ITEL 5KWH 48V Battery',
    price: 'Negotiable',
    image: '/images/itel/ITEL 5KWH 48V Battery.png',
    category: 'Batteries',
    description: 'Compact 48V lithium battery for dependable energy storage. Great for home backup systems and scalable solar setups.',
  },
  {
    id: 'solar-it-6kw-hybrid-inverter',
    name: 'ITEL 6KW Hybrid Inverter',
    price: 'Negotiable',
    image: '/images/itel/ITEL 6KW Hybrid Inverter.png',
    category: 'Inverters',
    description: 'Efficient 6kW hybrid inverter for medium-sized homes. Delivers smooth power switching and smart solar utilization.',
  },
  {
    id: 'solar-it-power-tank',
    name: 'ITEL Power Tank',
    price: 'Negotiable',
    image: '/images/itel/ITEL Power Tank.png',
    category: 'All-In-One',
    description: 'Portable all-in-one power solution for essential appliances and devices. A convenient backup option for homes and small offices.',
  },
  {
    id: 'solar-it-410w-panel',
    name: 'Itel 410W PV Panel',
    price: 'Negotiable',
    image: '/images/itel/Itel 410W PV Panel.png',
    category: 'Solar Panels',
    description: 'Durable 410W solar panel offering dependable output for everyday solar power needs.',
  },
  {
    id: 'solar-it-8kw-hybrid-inverter',
    name: 'ITEL 8KW Hybrid Inverter',
    price: 'Negotiable',
    image: '/images/itel/ITEL 8KW Hybrid Inverter.png',
    category: 'Inverters',
    description: 'Powerful 8kW hybrid inverter built for demanding loads. Supports stable performance for homes and business environments.',
  },
]

function formatNGN(price) {
  if (price === 'Negotiable' || price === 'negotiable' || price === undefined || price === null || price === '') return 'Negotiable'
  const num = typeof price === 'number' ? price : Number(String(price).replace(/[^0-9.-]/g, ''))
  if (Number.isFinite(num) && num > 0) return `NGN ${num.toLocaleString('en-NG')}`
  return 'Negotiable'
}

export default function FeaturedProducts() {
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
    <section className="mx-auto max-w-[1440px] px-4 sm:px-6 py-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#265073]">Grand-PE Solar</p>
          <h2 className="font-display text-xl text-[#1b1b1b] mt-1">Featured Solar Products</h2>
        </div>
      </div>

      <div className="relative mt-4 h-[320px] w-full overflow-clip">
        <div className="h-full overflow-hidden" ref={emblaRef}>
          <div className="flex h-full items-start">
            {featuredItems.map((item) => (
              <div key={item.id} className="h-full w-[180px] shrink-0 pr-[12px]">
                <div className="relative h-full w-[168px]">
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="absolute left-0 top-0 block h-[168px] w-[168px] overflow-hidden rounded-xl bg-[#f6f8fb] transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                  >
                    <img src={item.image} alt={item.name} className="object-contain w-full h-full p-3" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="absolute left-0 right-0 top-[176px] min-h-[44px] overflow-hidden text-left"
                  >
                    <p className="text-[14px] leading-[20px] tracking-[0.02px] text-[#1b1b1b] line-clamp-2 hover:text-[#265073]">
                      {item.name}
                    </p>
                  </button>

                  <div className="absolute left-0 right-0 top-[224px] flex min-h-[24px] items-end">
                    <p className="text-[14px] leading-[20px] tracking-[0.02px] text-[#265073] font-medium">{formatNGN(item.price)}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddToCart(item)}
                    className="absolute left-0 right-0 top-[258px] flex items-center justify-center rounded-full border border-[#1b1b1b] py-[9.75px] text-center text-[14px] leading-[20px] tracking-[0.102px] text-[#1b1b1b] hover:bg-[#265073] hover:text-white hover:border-[#265073] transition-colors"
                  >
                    Add To Cart
                  </button>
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
          className="absolute left-[10px] top-1/2 flex size-[40px] -translate-y-1/2 items-center justify-center rounded-full bg-[#265073] text-white disabled:opacity-40"
        >
          <ChevronRight className="h-[14px] w-[14px] rotate-180" />
        </button>
        <button
          type="button"
          onClick={() => emblaApi?.scrollNext()}
          disabled={!canNext}
          aria-label="Next"
          className="absolute right-[10px] top-1/2 flex size-[40px] -translate-y-1/2 items-center justify-center rounded-full bg-[#265073] text-white disabled:opacity-40"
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
