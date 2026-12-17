"use client"

import { ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../lib/cart'
import { isLoggedIn } from '../lib/auth'
import ProductDetailsModal from './ProductDetailsModal'

const fallbackSolarItems = [
  {
    id: 'solar-it-11kw-hybrid-inverter',
    name: 'ITEL 11KW Hybrid Inverter',
    price: 'Negotiable',
    image: '/images/itel/ITEL 11KW Hybrid Inverter.png',
    category: 'Inverters',
    description: 'Robust 11kW hybrid inverter for homes and businesses that need dependable, high-capacity solar power management.',
  },
  {
    id: 'solar-it-16kwh-48v-battery',
    name: 'ITEL 16KWH 48V Battery',
    price: 'Negotiable',
    image: '/images/itel/ITEL 16KWH 48V Battery.png',
    category: 'Batteries',
    description: 'High-capacity lithium battery storage for extended backup and improved energy independence.',
  },
  {
    id: 'solar-it-4kw-hybrid-inverter',
    name: 'ITEL 4KW Hybrid Inverter',
    price: 'Negotiable',
    image: '/images/itel/ITEL 4KW Hybrid Inverter.png',
    category: 'Inverters',
    description: 'A practical hybrid inverter for essential home loads, offering efficient solar conversion and reliable backup support.',
  },
  {
    id: 'solar-it-5kwh-24v-battery',
    name: 'ITEL 5KWH 24V Battery',
    price: 'Negotiable',
    image: '/images/itel/ITEL 5KWH 24V Battery.png',
    category: 'Batteries',
    description: 'Durable 24V lithium battery designed for stable storage in compact solar power systems.',
  },
  {
    id: 'solar-it-620w-panel-b',
    name: 'Itel 620W PV Panel',
    price: 'Negotiable',
    image: '/images/itel/Itel 620W PV Panel.png',
    category: 'Solar Panels',
    description: 'Premium high-watt solar panel for maximizing energy harvest on rooftops and commercial installations.',
  },
  {
    id: 'solar-it-3kw-hybrid-inverter',
    name: 'ITEL 3KW Hybrid Inverter',
    price: 'Negotiable',
    image: '/images/itel/ITEL 3KW Hybrid Inverter.png',
    category: 'Inverters',
    description: 'Compact 3kW hybrid inverter suited for apartments and small homes with essential power needs.',
  },
  {
    id: 'solar-it-2-5kwh-24v-battery',
    name: 'ITEL 2.5KWH 24V Battery',
    price: 'Negotiable',
    image: '/images/itel/ITEL 2.5KWH 24V Battery.png',
    category: 'Batteries',
    description: 'Entry-capacity lithium battery ideal for small backup systems and modular expansion.',
  },
  {
    id: 'solar-it-power-go-pro',
    name: 'ITEL Power Go Pro',
    price: 'Negotiable',
    image: '/images/itel/ITEL Power Go Pro.png',
    category: 'Solar Small Equipment',
    description: 'Portable power companion for on-the-go energy needs, devices, and light backup use.',
  },
]

function formatNGN(price) {
  if (price === 'Negotiable' || price === 'negotiable' || price === undefined || price === null || price === '') return 'Negotiable'
  const num = typeof price === 'number' ? price : Number(String(price).replace(/[^0-9.-]/g, ''))
  if (Number.isFinite(num) && num > 0) return `NGN ${num.toLocaleString('en-NG')}`
  return 'Negotiable'
}

export default function ExploreSolarPowerSolutions() {
  const [products, setProducts] = useState([])
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const fetchProducts = async () => {
      const categories = [
        "Solar Small Equipment",
        "Inverters",
        "Batteries",
        "All-In-One",
        "Solar Panels",
      ]

      const base = process.env.REACT_APP_API_URL
      if (!base) {
        setProducts([])
        return
      }

      try {
        const responses = await Promise.all(
          categories.map((category) =>
            fetch(`${base}/products?category=${encodeURIComponent(category)}`)
          )
        )

        const results = await Promise.all(
          responses.map((res) => {
            if (!res.ok) throw new Error(`HTTP error: ${res.status}`)
            return res.json()
          })
        )

        const allProducts = results.flat().filter(Boolean)
        setProducts(allProducts)
      } catch (error) {
        console.error("Failed to fetch products:", error)
        setProducts([])
      }
    }

    fetchProducts()
  }, [])

  const { items, addItem, setPendingAddItem } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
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
    const productId = item.id || item._id || item.name
    const cartItem = {
      productId,
      name: item.name || 'Solar Product',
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

  const apiItems = products.map((p, idx) => ({
    ...p,
    id: p._id || p.id || `api-solar-${idx}`,
    name: p.name || 'Solar Product',
    price: p.price ?? 'Negotiable',
    image: p.image || '/images/grand_pe_solar.png',
    category: p.category || 'Solar Product',
    description: p.description || 'Quality Grand-PE solar product. Contact us for full specifications and availability.',
  }))

  const displayItems = [...apiItems, ...fallbackSolarItems]

  return (
    <section className="mx-auto max-w-[1440px] px-4 sm:px-6 py-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#265073]">Power Your Space</p>
          <h2 className="font-display text-xl text-[#1b1b1b] mt-1">Explore Solar Power Solutions</h2>
        </div>
        <a href="/all-products" className="text-sm font-medium text-[#265073] hover:underline">See all</a>
      </div>

      <div className="relative mt-4 h-[320px] w-full overflow-clip">
        <div className="h-full overflow-hidden" ref={emblaRef}>
          <div className="flex h-full items-start">
            {displayItems.map((item) => {
              const itemId = item.id || item._id || item.name
              return (
                <div key={itemId} className="h-full w-[180px] shrink-0 pr-[12px]">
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
              )
            })}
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
          cartQty={getQty(selected.id || selected._id || selected.name)}
        />
      )}
    </section>
  )
}
