import { categories } from "../data/categories";

export default function CategoryHighlights() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#265073]">Grand-PE Solar</p>
          <h2 className="mt-1 text-2xl font-semibold text-gray-900 md:text-3xl">
            Shop Solar Categories
          </h2>
        </div>
        <a href="/all-products" className="hidden text-sm font-medium text-[#265073] hover:underline sm:inline-block">
          View all products
        </a>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((c) => (
          <a
            key={c.slug}
            href="/all-products"
            className="group relative overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md"
          >
            <div className="relative h-40 bg-[#f6f8fb] sm:h-48 lg:h-56">
              <img
                src={c.image}
                alt={c.name}
                className="h-full w-full object-contain p-4 transition duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="text-sm font-semibold text-white sm:text-base lg:text-lg">
                  {c.name}
                </h3>
                <p className="mt-0.5 text-[11px] text-white/85">Explore {c.name.toLowerCase()}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
