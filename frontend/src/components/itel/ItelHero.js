import React from "react";

function ItelHero() {
  return (
    <section
      id="top"
      className="
        relative
        w-full
        overflow-hidden
        bg-white
      "
    >

      {/* Hero image */}
      <picture className="block w-full">

        {/* Mobile hero */}
        <source
          media="(max-width: 767px)"
          srcSet="/images/itel/mobile_grand_pe_solar_panels_banner.png"
        />

        {/* Desktop hero */}
        <img
          src="/images/itel/grand_pe_solar_panels_banner.png"
          alt="itel solar panels banner"
          className="
            block
            h-auto
            min-h-[260px]
            w-full
            object-cover
            object-center
            md:min-h-[420px]
            lg:min-h-[560px]
          "
        />

      </picture>


      {/* Slider indicators */}
      <div
        className="
          absolute
          bottom-2
          left-1/2
          flex
          -translate-x-1/2
          items-center
          gap-1.5

          md:bottom-4
          md:gap-2
        "
      >
        <span
          className="
            h-[3px]
            w-7
            rounded-full
            bg-[#ff4b1f]

            md:h-[4px]
            md:w-[35px]
          "
        />

        <span
          className="
            h-[3px]
            w-7
            rounded-full
            bg-[#e5e5e5]

            md:h-[4px]
            md:w-[35px]
          "
        />
      </div>

    </section>
  );
}

export default ItelHero;