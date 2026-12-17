export default function PromotionalCards() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 sm:px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <a
          href="/all-products"
          className="group relative overflow-hidden rounded-xl aspect-video bg-neutral-100 shadow-soft transition-transform duration-200 hover:scale-[1.02]"
        >
          <img
            src="/images/itel/ITEL Power Tank.png"
            alt="Grand-PE Solar all-in-one power solutions"
            className="object-contain bg-[#f6f8fb] p-6 transition-transform duration-300 group-hover:scale-[1.03] w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">All-in-One Power</p>
            <h3 className="mt-1 text-lg sm:text-xl font-semibold text-white">Portable & Reliable Backup</h3>
          </div>
        </a>

        <a
          href="/all-products"
          className="group relative overflow-hidden rounded-xl aspect-video bg-neutral-100 shadow-soft transition-transform duration-200 hover:scale-[1.02]"
        >
          <img
            src="/images/itel/ITEL 12KW Hybrid Inverter.png"
            alt="Grand-PE Solar hybrid inverters"
            className="object-contain bg-[#f6f8fb] p-6 transition-transform duration-300 group-hover:scale-[1.03] w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">Hybrid Inverters</p>
            <h3 className="mt-1 text-lg sm:text-xl font-semibold text-white">Smart Power for Homes & Businesses</h3>
          </div>
        </a>
      </div>
    </section>
  )
}
