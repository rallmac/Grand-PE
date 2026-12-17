import { Bell, Mic, Search, Heart, ShoppingCart, Home, User, X } from "lucide-react";
import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../lib/cart';
import { isLoggedIn } from '../lib/auth';
import Navbar from './Navbar';



function formatNGN() {
  return "Negotiable";
}

const TABS = [
  { label: "All items", value: "all" },
  { label: "Latest Arrivals", value: "latest" },
  { label: "Inverters", value: "Inverters" },
  { label: "Batteries", value: "Batteries" },
  { label: "All-in-one", value: "All-In-One" },
  { label: "Solar Panels", value: "Solar Panels" },
];

export default function AllProducts() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [likedProducts, setLikedProducts] = useState(() => {
    try {
      const raw = localStorage.getItem('likedProducts');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });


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

  useEffect(() => {
    try {
      localStorage.setItem('likedProducts', JSON.stringify(likedProducts));
    } catch {
      // ignore storage errors
    }
  }, [likedProducts]);

  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProduct]);

  const { items: cartItems, addItem, setPendingAddItem } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const cartCount = cartItems.reduce((sum, i) => sum + (i.qty || 0), 0);

  const getProductId = (item) => String(item?._id || item?.id || item?.name || '');
  const getCartQty = (productId) => {
    const found = cartItems.find((i) => String(i.productId) === String(productId));
    return found?.qty || 0;
  };
  const getLikeCount = (productId) => (likedProducts[productId] ? 1 : 0);
  const toggleLike = (productId) => {
    setLikedProducts((prev) => {
      const next = { ...prev };
      if (next[productId]) {
        delete next[productId];
      } else {
        next[productId] = true;
      }
      return next;
    });
  };

  const handleAddToCart = (item) => {
    const productId = getProductId(item);
    const cartItem = {
      productId,
      name: item.name,
      price: "Negotiable",
      image: item.image,
      qty: 1,
    };
    if (!isLoggedIn()) {
      setPendingAddItem(cartItem);
      navigate(`/signin?redirect=${encodeURIComponent(location.pathname + location.search)}`);
      return;
    }
    addItem(cartItem);
  };

  const getProductDate = (item) => {
    const value = item?.createdAt || item?.updatedAt || item?.date;
    const time = value ? new Date(value).getTime() : 0;
    return Number.isNaN(time) ? 0 : time;
  };

  const visibleProducts = (() => {
    if (activeTab === "all") return products;

    if (activeTab === "latest") {
      return [...products].sort((a, b) => getProductDate(b) - getProductDate(a));
    }

    return products.filter((item) => {
      const category = String(item?.category || "").toLowerCase();
      return category === activeTab.toLowerCase();
    });
  })();

  const activeTabLabel = TABS.find((tab) => tab.value === activeTab)?.label || "All items";
  const sectionTitle = activeTab === "all" ? "New Arrivals" : activeTabLabel;

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">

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
                alt="Grand-PE"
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
            <a href="/cart" className="relative hidden md:flex w-10 h-10 items-center justify-center rounded-full bg-gray-100">
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#265073] text-white text-[10px] leading-5 text-center font-semibold">
                  {cartCount}
                </span>
              )}
            </a>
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
          <a href="/cart" className="relative w-10 h-10 flex items-center justify-center rounded-full bg-gray-100">
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#265073] text-white text-[10px] leading-5 text-center font-semibold">
                {cartCount}
              </span>
            )}
          </a>
        </div>
      </header>

      {/* PRODUCTS NAVBAR */}
      <Navbar />

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-4 pt-6 pb-28 md:pb-6">

        {/* HERO */}
        <div className="relative rounded-2xl overflow-hidden">
          <img
            src="images/itel_logo_banner.png"
            className="w-full h-[180px] md:h-[300px] object-cover"
            alt="Products banner"
          />
          <button className="absolute bottom-4 left-4 bg-black text-white text-sm px-4 py-2 rounded-full">
            Grab the Deal
          </button>
        </div>

        {/* TABS */}
        <div className="flex gap-4 mt-6 overflow-x-auto text-sm">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveTab(tab.value)}
                className={`whitespace-nowrap rounded-full px-4 py-2 transition ${
                  isActive
                    ? "bg-gray-900 text-white"
                    : "text-gray-500 hover:bg-gray-100 hover:text-gray-800"
                }`}
                aria-pressed={isActive}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* PRODUCTS */}
        <section className="mt-6">
          <h2 className="font-semibold text-lg mb-4">
            {sectionTitle}
          </h2>

          {loading ? (
            <p className="text-gray-500 text-sm">Loading products...</p>
          ) : visibleProducts.length === 0 ? (
            <p className="text-gray-500 text-sm">
              No products available in this category.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">

              {visibleProducts.map((item) => {
                const productId = getProductId(item);
                const liked = !!likedProducts[productId];
                const likeCount = getLikeCount(productId);
                const cartQty = getCartQty(productId);
                return (
                  <div
                    key={productId}
                    onClick={() => setSelectedProduct(item)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProduct(item);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    className="bg-white rounded-2xl shadow-sm hover:shadow-md transition p-2 relative cursor-pointer"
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
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLike(productId);
                      }}
                      className={`absolute top-3 right-3 rounded-full px-2 py-1 shadow flex items-center gap-1 text-xs transition ${
                        liked ? "bg-red-50 text-red-500" : "bg-white text-gray-600 hover:text-red-500"
                      }`}
                      aria-label={liked ? "Unlike product" : "Like product"}
                      aria-pressed={liked}
                    >
                      <Heart size={14} className={liked ? "fill-current" : ""} />
                      <span className="min-w-[10px] text-center font-medium">{likeCount}</span>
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
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddToCart(item);
                        }}
                        className={`relative p-2 rounded-full transition ${
                          cartQty > 0
                            ? "bg-[#265073] text-white"
                            : "hover:bg-gray-100 text-gray-700"
                        }`}
                        aria-label={`Add ${item.name} to cart`}
                        title={cartQty > 0 ? `In cart: ${cartQty}` : "Add to cart"}
                      >
                        <ShoppingCart size={16} />
                        {cartQty > 0 && (
                          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-emerald-500 text-white text-[10px] leading-[18px] text-center font-semibold border border-white">
                            {cartQty}
                          </span>
                        )}
                      </button>

                    </div>

                  </div>
                );
              })}

            </div>
          )}
        </section>
      </main>

      {/* PRODUCT DETAILS POPUP */}
      {selectedProduct && (() => {
        const selectedId = getProductId(selectedProduct);
        const selectedCartQty = getCartQty(selectedId);
        return (
          <div
            className="fixed inset-0 z-[100] overflow-auto bg-black/50 p-2 sm:p-4"
            onClick={() => setSelectedProduct(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProduct.name || 'Product details'}
          >
            <div className="flex min-h-full items-center justify-center">
              <div
                className="relative my-auto flex w-full max-w-3xl max-h-[calc(100dvh-1rem)] sm:max-h-[calc(100dvh-2rem)] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="absolute right-2 top-2 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-gray-700 shadow ring-1 ring-black/5 hover:bg-gray-100 sm:right-3 sm:top-3"
                  aria-label="Close product details"
                >
                  <X size={18} />
                </button>

              <div className="min-h-0 flex-1 overflow-auto overscroll-contain">
                <div className="grid gap-0 md:grid-cols-2 md:h-full">
                  <div className="bg-gray-50 p-3 sm:p-4 md:p-6 flex items-center justify-center">
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      className="max-h-[20vh] sm:max-h-[30vh] md:max-h-[420px] w-full rounded-xl object-contain"
                    />
                  </div>

                  <div className="flex min-w-0 min-h-0 flex-col p-4 sm:p-5 md:p-6">
                    <p className="pr-10 text-xs font-semibold uppercase tracking-wide text-[#265073]">
                      {selectedProduct.category || 'Uncategorized'}
                    </p>
                    <h3 className="mt-2 pr-10 text-lg font-bold leading-snug text-gray-900 sm:text-2xl line-clamp-2">
                      {selectedProduct.name || 'Product'}
                    </h3>

                    <p className="mt-2 text-sm font-semibold text-gray-900 sm:mt-3 sm:text-base">
                      Price: <span className="text-[#265073]">{formatNGN(selectedProduct.price)}</span>
                    </p>

                    <div className="mt-3 sm:mt-5 min-h-0 flex-1">
                      <p className="text-sm font-semibold text-gray-900">Description</p>
                      <p className="mt-2 whitespace-pre-line pr-1 text-sm leading-6 text-gray-600">
                        {selectedProduct.description || 'No description available for this product.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100 bg-white px-4 py-3 sm:px-5 sm:py-4 md:px-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                  <button
                    type="button"
                    onClick={() => handleAddToCart(selectedProduct)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#265073] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1f3e59] sm:w-auto"
                  >
                    <ShoppingCart size={16} />
                    Add to cart
                  </button>
                  {selectedCartQty > 0 && (
                    <span className="text-center text-sm text-gray-500 sm:text-left">
                      In cart: <span className="font-semibold text-gray-800">{selectedCartQty}</span>
                    </span>
                  )}
                </div>
              </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* MOBILE BOTTOM NAV */}
      <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-white rounded-full shadow-lg py-3 flex justify-around md:hidden">
        <a href="/home" aria-label="Home" className="p-2"><Home /></a>
        <a href="/all-products" aria-label="Products" className="relative p-2">
          <Heart />
        </a>
        <a href="/cart" aria-label="Cart" className="relative p-2">
          <ShoppingCart />
          {cartCount > 0 && (
            <span className="absolute -top-0.5 right-0 min-w-[18px] h-[18px] px-1 rounded-full bg-[#265073] text-white text-[10px] leading-[18px] text-center font-semibold">
              {cartCount}
            </span>
          )}
        </a>
        <a href="/signin" aria-label="Account" className="p-2"><User /></a>
      </nav>
    </div>
  );
}
