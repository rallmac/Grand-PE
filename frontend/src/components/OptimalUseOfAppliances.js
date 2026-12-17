"use client"

import { ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../lib/cart'
import { isLoggedIn } from '../lib/auth'
import ProductDetailsModal from './ProductDetailsModal'

const solarUseCases = [
  {
    id: 'usecase-home-backup',
    name: 'Reliable Home Backup Power',
    price: 'Negotiable',
    image: '/images/itel/ITEL Power Tank 1000W.png',
    category: 'Home Solution',
    description: 'Keep essential home appliances running during outages with a clean, quiet solar backup setup from Grand-PE Solar.',
  },
  {
    id: 'usecase-business-power',
    name: 'Power for Shops & Offices',
    price: 'Negotiable',
    image: '/images/itel/ITEL 11KW Hybrid Inverter.png',
    category: 'Business Solution',
    description: 'Support business operations with stable solar power that reduces downtime and fuel costs for offices, shops, and workspaces.',
  },
  {
    id: 'usecase-panel-installation',
    name: 'High-Output Solar Panel Setup',
    price: 'Negotiable',
    image: '/images/itel/Itel 620W PV Panel.png',
    category: 'Solar Panels',
    description: 'Maximize energy generation with durable high-watt panels sized for Nigerian homes and commercial rooftops.',
  },
  {
    id: 'usecase-night-storage',
    name: 'Day-to-Night Energy Storage',
    price: 'Negotiable',
    image: '/images/itel/ITEL 16KWH 48V Battery.png',
    category: 'Battery Storage',
    description: 'Store solar energy during the day and use it at night with dependable lithium battery solutions.',
  },
  {
    id: 'usecase-hybrid-system',
    name: 'Smart Hybrid Inverter System',
    price: 'Negotiable',
    image: '/images/itel/ITEL 6KW Hybrid Inverter.png',
    category: 'Inverters',
    description: 'A smart hybrid setup that balances solar, battery, and grid power automatically for efficient everyday use.',
  },
  {
    id: 'usecase-portable-power',
    name: 'Portable Power on the Go',
    price: 'Negotiable',
    image: '/images/itel/ITEL Power Go.png',
    category: 'Portable Power',
    description: 'Stay powered anywhere with portable Grand-PE solar products for devices, travel, and light backup needs.',
  },
  {
    id: 'usecase-family-power',
    name: 'Comfort for the Whole Family',
    price: 'Negotiable',
    image: '/images/itel/itel_power_tank_solar_power.png',
    category: 'Home Solution',
    description: 'Enjoy uninterrupted comfort at home with solar systems sized for lighting, fans, entertainment, and essentials.',
  },
  {
    id: 'usecase-scalable-storage',
    name: 'Scalable Lithium Storage',
    price: 'Negotiable',
    image: '/images/itel/ITEL 5KWH 48V Battery.png',
    category: 'Battery Storage',
    description: 'Start small and expand over time with modular lithium batteries that grow with your energy needs.',
  },
]

function formatNGN(price) {
  if (price === 'Negotiable' || price === 'negotiable' || price === undefined || price === null || price === '') return 'Negotiable'
  const num = typeof price === 'number' ? price : Number(String(price).replace(/[^0-9.-]/g, ''))
  if (Number.isFinite(num) && num > 0) return `NGN ${num.toLocaleString('en-NG')}`
  return 'Negotiable'
}

export default function OptimalUseOfAppliances() {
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
      category: item.category || 'Solar Solution',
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
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#265073]">Real-Life Solar Use</p>
        <h2 className="font-display text-xl text-[#1b1b1b] mt-1">Solar Solutions for Every Need</h2>
      </div>
      <div className="relative mt-4 h-[320px] w-full overflow-clip">
        <div className="h-full overflow-hidden" ref={emblaRef}>
          <div className="flex h-full items-start">
            {solarUseCases.map((item) => (
              <div key={item.id} className="h-full w-[180px] shrink-0 pr-[12px]">
                <div className="flex h-full w-[168px] flex-col">
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="relative block h-[168px] w-[168px] overflow-hidden rounded-xl bg-[#f6f8fb] transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                  >
                    <img src={item.image} alt={item.name} className="object-contain w-full h-full p-3" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="min-h-[44px] overflow-hidden pt-[8px] text-left"
                  >
                    <p className="text-[14px] leading-[20px] tracking-[0.02px] text-[#1b1b1b] line-clamp-2 hover:text-[#265073]">{item.name}</p>
                  </button>

                  <div className="flex min-h-[24px] items-end pt-[4px]">
                    <p className="text-[14px] leading-[20px] tracking-[0.02px] text-[#265073] font-medium">{formatNGN(item.price)}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddToCart(item)}
                    className="mt-auto flex items-center justify-center rounded-full border border-[#1b1b1b] py-[9.75px] text-center text-[14px] leading-[20px] tracking-[0.102px] text-[#1b1b1b] hover:bg-[#265073] hover:text-white hover:border-[#265073] transition-colors"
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
