import { ShoppingCart, X } from "lucide-react";
import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../../lib/cart";
import { isLoggedIn } from "../../lib/auth";

function formatNGN() {
  return "Negotiable";
}

function getProductId(item) {
  return String(item?._id || item?.id || item?.name || "");
}

export default function ProductDetailsPopup({ product, onClose }) {
  const { items: cartItems, addItem, setPendingAddItem } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const productId = getProductId(product);
  const cartItem = cartItems.find((i) => String(i.productId) === String(productId));
  const cartQty = cartItem?.qty || 0;

  const handleAddToCart = () => {
    const cartItem = {
      productId,
      name: product.name,
      price: "Negotiable",
      image: product.image,
      qty: 1,
    };
    if (!isLoggedIn()) {
      setPendingAddItem(cartItem);
      navigate(`/signin?redirect=${encodeURIComponent(location.pathname + location.search)}`);
      return;
    }
    addItem(cartItem);
  };

  return (
    <div
      className="fixed inset-0 z-[100] overflow-auto bg-black/50 p-2 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.name || "Product details"}
    >
      <div className="flex min-h-full items-center justify-center">
        <div
          className="relative my-auto flex w-full max-w-3xl max-h-[calc(100dvh-1rem)] sm:max-h-[calc(100dvh-2rem)] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-2 top-2 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-gray-700 shadow ring-1 ring-black/5 hover:bg-gray-100 sm:right-3 sm:top-3"
            aria-label="Close product details"
          >
            <X size={18} />
          </button>

          <div className="min-h-0 flex-1 overflow-auto overscroll-contain">
            <div className="grid gap-0 md:h-full md:grid-cols-2">
              <div className="flex items-center justify-center bg-gray-50 p-3 sm:p-4 md:p-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-[20vh] w-full rounded-xl object-contain sm:max-h-[30vh] md:max-h-[420px]"
                />
              </div>

              <div className="flex min-h-0 min-w-0 flex-col p-4 sm:p-5 md:p-6">
                <p className="pr-10 text-xs font-semibold uppercase tracking-wide text-[#265073]">
                  {product.category || "Product"}
                </p>
                <h3 className="mt-2 line-clamp-2 pr-10 text-lg font-bold leading-snug text-gray-900 sm:text-2xl">
                  {product.name || "Product"}
                </h3>

                <p className="mt-2 text-sm font-semibold text-gray-900 sm:mt-3 sm:text-base">
                  Price: <span className="text-[#265073]">{formatNGN(product.price)}</span>
                </p>

                <div className="mt-3 min-h-0 flex-1 sm:mt-5">
                  <p className="text-sm font-semibold text-gray-900">Description</p>
                  <p className="mt-2 whitespace-pre-line pr-1 text-sm leading-6 text-gray-600">
                    {product.description || "No description available for this product."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 bg-white px-4 py-3 sm:px-5 sm:py-4 md:px-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#265073] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1f3e59] sm:w-auto"
              >
                <ShoppingCart size={16} />
                Add to cart
              </button>
              {cartQty > 0 && (
                <span className="text-center text-sm text-gray-500 sm:text-left">
                  In cart: <span className="font-semibold text-gray-800">{cartQty}</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
