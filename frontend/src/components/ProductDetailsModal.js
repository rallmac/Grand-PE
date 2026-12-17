import { ShoppingCart, X } from "lucide-react";

function formatPrice(price) {
  if (price === "Negotiable" || price === "negotiable" || price === undefined || price === null || price === "") {
    return "Negotiable";
  }
  const num = typeof price === "number" ? price : Number(String(price).replace(/[^0-9.-]/g, ""));
  if (Number.isFinite(num) && num > 0) return `NGN ${num.toLocaleString("en-NG")}`;
  return "Negotiable";
}

export default function ProductDetailsModal({ product, onClose, onAddToCart, cartQty = 0 }) {
  if (!product) return null;

  const name = product.name || [product.nameLine1, product.nameLine2].filter(Boolean).join(" ") || "Product";
  const image = product.image || product.img || "";
  const category = product.category || "Solar Product";
  const description = product.description || "Contact Grand-PE Solar for full specifications, availability, and installation support for this product.";

  return (
    <div
      className="fixed inset-0 z-[100] overflow-auto bg-black/50 p-2 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={name}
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
            <div className="grid gap-0 md:grid-cols-2 md:h-full">
              <div className="bg-gray-50 p-3 sm:p-4 md:p-6 flex items-center justify-center">
                {image ? (
                  <img
                    src={image}
                    alt={name}
                    className="max-h-[20vh] sm:max-h-[30vh] md:max-h-[420px] w-full rounded-xl object-contain"
                  />
                ) : (
                  <div className="flex h-48 w-full items-center justify-center rounded-xl bg-gray-100 text-sm text-gray-400">
                    No image available
                  </div>
                )}
              </div>

              <div className="flex min-w-0 min-h-0 flex-col p-4 sm:p-5 md:p-6">
                <p className="pr-10 text-xs font-semibold uppercase tracking-wide text-[#265073]">
                  {category}
                </p>
                <h3 className="mt-2 pr-10 text-lg font-bold leading-snug text-gray-900 sm:text-2xl line-clamp-3">
                  {name}
                </h3>

                <p className="mt-2 text-sm font-semibold text-gray-900 sm:mt-3 sm:text-base">
                  Price: <span className="text-[#265073]">{formatPrice(product.price)}</span>
                </p>

                <div className="mt-3 sm:mt-5 min-h-0 flex-1">
                  <p className="text-sm font-semibold text-gray-900">Description</p>
                  <p className="mt-2 whitespace-pre-line pr-1 text-sm leading-6 text-gray-600">
                    {description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 bg-white px-4 py-3 sm:px-5 sm:py-4 md:px-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
              <button
                type="button"
                onClick={() => onAddToCart(product)}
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
