import React from "react";

function ExploreItel() {
  return (
    <section className="relative min-h-[215px] overflow-hidden bg-[#111] md:min-h-[430px]">
      <img
        src="/images/itel/explore-itel.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 flex min-h-[215px] flex-col items-center justify-center text-white md:min-h-[430px]">
        <h2 className="mb-2 text-[10px] font-bold md:mb-5 md:text-[34px]">Explore itel</h2>
        <button type="button" aria-label="Play itel video" className="flex h-[19px] w-7 items-center justify-center rounded-full border border-white/80 bg-white/10 text-[8px] md:h-8 md:w-[45px] md:text-base">
          ▶
        </button>
      </div>
    </section>
  );
}

export default ExploreItel;
