import { Bell, Mic, Search, Heart, ShoppingCart, Home, User } from "lucide-react";
import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { useCart } from '../lib/cart';
import  Navbar  from './Navbar'



function formatNGN(price) {
  return `₦${Number(price).toLocaleString("en-NG")}`;
}

export default function AllProducts() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);


 useEffect(() => {
  const fetchProducts = async () => {

    const categories = [
      "Solar Small Equipment",
      "Inverters",
      "Batteries",
      "All-In-One",
      "Solar Panels"
    ];

    try {
      const responses = await Promise.all(
        categories.map(category =>
          fetch(
            `${process.env.REACT_APP_API_URL}/products?category=${encodeURIComponent(category)}`
          )
        )
      );

      // Convert all responses to JSON
      const results = await Promise.all(
        responses.map(res => {
          if (!res.ok) {
            throw new Error(`HTTP error: ${res.status}`);
          }
          return res.json();
        })
      );

      // Combine products from all four categories
      const allProducts = results.flat();

      setProducts(allProducts);

    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
        setLoading(false);
    }
  };

    fetchProducts();
  }, []);

  const { addItem } = useCart()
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

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* NAVBAR (Desktop + Mobile) */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          
          {/* Left */}
          <div className="flex items-center gap-3">
            <a href='/home'>
            <img
              //src="https://i.pravatar.cc/100"
              src="images/grand_pe_solar.png"
              className="w-10 h-10 rounded-full"
            />
            </a>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold">Hi</p>
              <p className="text-xs text-gray-400">Welcome to Grand-PE</p>
            </div>
          </div>

          {/* Search (Desktop Center) */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-6 bg-gray-100 rounded-full px-4 py-2">
            <Search size={16} className="text-gray-400" />
            <input
              placeholder="Search products..."
              className="bg-transparent outline-none text-sm ml-2 w-full"
            />
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100">
              <Bell size={18} />
            </button>
            <button className="hidden md:flex w-10 h-10 items-center justify-center rounded-full bg-gray-100">
              <ShoppingCart size={18} />
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden px-4 pb-3 flex gap-3">
          <div className="flex items-center flex-1 bg-gray-100 rounded-full px-4 py-2">
            <Search size={16} className="text-gray-400" />
            <input
              placeholder="Search"
              className="bg-transparent outline-none text-sm ml-2 w-full"
            />
          </div>
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100">
            <Mic size={18} />
          </div>
        </div>
      </header>

      {/* PRODUCTS NAVBAR */}
      <Navbar />

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-4 py-6">

        {/* HERO */}
        <div className="relative rounded-2xl overflow-hidden">
          <img
            src="images/itel_logo_banner.png"
            className="w-full h-[180px] md:h-[300px] object-cover"
          />
          <button className="absolute bottom-4 left-4 bg-black text-white text-sm px-4 py-2 rounded-full">
            Grab the Deal
          </button>
        </div>

        {/* TABS */}
        <div className="flex gap-4 mt-6 overflow-x-auto text-sm">
          <span className="px-4 py-2 bg-gray-200 rounded-full whitespace-nowrap">
            All items
          </span>
          <span className="text-gray-400 whitespace-nowrap">Latest Arrivals</span>
          <span className="text-gray-400 whitespace-nowrap">Inverters</span>
          <span className="text-gray-400 whitespace-nowrap">Batteries</span>
          <span className="text-gray-400 whitespace-nowrap">All-in-one</span>
          <span className="text-gray-400 whitespace-nowrap">Solar Panels</span>
        </div>

        {/* PRODUCTS */}
        <section className="mt-6">
          <h2 className="font-semibold text-lg mb-4">
            New Arrivals
          </h2>

          {loading ? (
            <p className="text-gray-500 text-sm">Loading products...</p>
          ) : products.length === 0 ? (
            <p className="text-gray-500 text-sm">
              No products available.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">

              {products.map((item) => (
                <div
                  key={item._id || item.id}
                  className="bg-white rounded-2xl shadow-sm hover:shadow-md transition p-2 relative"
                >

                  {/* PRODUCT IMAGE */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-32 object-cover rounded-xl"
                  />

                  {/* FAVOURITE BUTTON */}
                  <button
                    type="button"
                    className="absolute top-3 right-3 bg-white rounded-full p-1 shadow"
                  >
                    <Heart size={14} />
                  </button>

                  {/* PRODUCT NAME */}
                  <div className="mt-3 text-sm">
                    <p className="font-medium truncate">
                      {item.name}
                    </p>
                  </div>

                  {/* PRICE AND CART */}
                  <div className="flex justify-between items-center mt-3 text-sm">

                    <span className="font-semibold">
                      {formatNGN(item.price)}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          productId: item._id || item.id,
                          name: item.name,
                          price: item.price,
                          image: item.image,
                          qty: 1,
                        })
                      }
                      className="p-1 hover:bg-gray-100 rounded-full"
                    >
                      <ShoppingCart size={16} />
                    </button>

                  </div>

                </div>
              ))}

            </div>
          )}
        </section>

        {/* <section className="mt-6">
          <h2 className="font-semibold text-lg mb-4">New Arrivals</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((item) => (
              <div key={item.id} className="h-full w-[161.73px] shrink-0 pr-[10px]">
                <div className="relative h-full w-[151.73px]">
                    <a href={item.href} className="absolute left-0 top-0 block h-[151.74px] w-[151.73px] overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="object-cover w-full h-full"
                    />
                  </a>

                  <div className="absolute left-0 right-0 top-[151.74px] min-h-[46px] overflow-hidden pt-[7px]">
                    <p className="text-[14px] leading-[20px] tracking-[0.102px] text-[#1b1b1b]">{item.name}</p>
                  </div>

                  <div className="absolute left-0 right-0 top-[198.74px] flex min-h-[43px] items-end pt-[16px]">
                    <p className="pb-[7px] text-[14px] leading-[20px] tracking-[0.102px] text-[#1b1b1b]">{formatNGN(item.price)}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        productId: item.id,
                        name: item.name,
                        price: item.price,
                        image: item.image,
                        qty: 1,
                      })
                    }
                    className="absolute left-0 right-0 top-[248.74px] flex items-center justify-center rounded-full border border-[#1b1b1b] py-[9.75px] text-center text-[14px] leading-[20px] tracking-[0.102px] text-[#1b1b1b]"
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            ))};

            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-sm hover:shadow-md transition p-2 relative"
              >
                <img
                  src={
                    i % 2 === 0
                      ? "https://images.unsplash.com/photo-1618220179428-22790b461013"
                      : "https://images.unsplash.com/photo-1505693314120-0d443867891c"
                  }
                  className="w-full h-32 object-cover rounded-xl"
                />

                <button className="absolute top-2 right-2 bg-white rounded-full p-1 shadow">
                  <Heart size={14} />
                </button>

                <div className="flex justify-between items-center mt-3 text-sm">
                  <span className="font-semibold">
                    ${i % 2 === 0 ? "3000" : "2200"}
                  </span>
                  <ShoppingCart size={16} />
                </div>
              </div>
            ))}
          </div>
        </section> */}
      </main>

      {/* MOBILE BOTTOM NAV */}
      <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-white rounded-full shadow-lg py-3 flex justify-around md:hidden">
        <Home />
        <Heart />
        <ShoppingCart />
        <User />
      </nav>
    </div>
  );
}