import React from "react";
import { useNavigate } from "react-router-dom";

function ExploreItel() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[215px] overflow-hidden bg-[#0f172a] md:min-h-[430px]">
      <img
        src="/images/itel/grand_pe_solar_panels_banner.png"
        alt="itel solar panels"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/30 to-black/45" />
      <div className="relative z-10 flex min-h-[215px] flex-col items-center justify-center px-4 text-center text-white md:min-h-[430px]">
        <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white/85 md:mb-3 md:text-[12px]">
          Clean Energy for Every Home
        </p>
        <h2 className="mb-3 text-[18px] font-bold md:mb-5 md:text-[38px]">Explore itel Solar</h2>
        <button
          type="button"
          aria-label="Explore itel solar products"
          onClick={() => navigate("/all-products")}
          className="flex items-center gap-3 rounded-full border border-white/80 bg-white/10 px-5 py-2 text-[10px] font-medium backdrop-blur-[2px] transition hover:bg-white/20 md:px-7 md:py-3 md:text-[13px]"
        >
          <span>Learn More</span>
          <span>›</span>
        </button>
      </div>
    </section>
  );
}

export default ExploreItel;
