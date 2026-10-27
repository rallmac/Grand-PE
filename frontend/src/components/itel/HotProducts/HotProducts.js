import React from "react";
import HotProductCard from "./HotProductCard";

const hotProducts = [
  {
    name: "BudsAir 5e",
    description: "Soft Sound, Softer Fit",
    image: "/images/itel/BudsAir_5e_desktop.png",
  },
  {
    name: "Smart Watch Fit O23 Plus",
    description: "Emoji Your Energy",
    image: "/images/itel/pc_Smart_Watch_Fit_O23_Plus_638_478.png",
  },
  {
    name: "SUPER 26 Ultra",
    description: "144Hz Vision, 6-Year Unbeatable",
    image: "/images/itel/super-26-ultra-desktop.png",
  },
  {
    name: "POWER 70",
    description: "10000mAh Mega Battery",
    image: "/images/itel/Power_70_desktop.png",
  },
];

function HotProducts() {
  return (
    <section className="bg-[#f5f5f5] px-3 pb-8 pt-5 md:px-4 md:pb-[75px] md:pt-8">
      <div className="mx-auto w-full max-w-[1200px]">

        {/* Section title */}
        <h2
          className="
            mb-5
            text-center
            text-[18px]
            font-bold
            tracking-[-0.3px]
            text-[#292929]

            md:mb-7
            md:text-[27px]
          "
        >
          Hot Products
        </h2>

        {/* Products grid */}
        <div
          className="
            grid
            grid-cols-2
            gap-2

            md:grid-cols-[1.2fr_0.9fr_0.9fr]
            md:grid-rows-2
            md:gap-[10px]
          "
        >

          {/* PowerPulse */}
          <article
            className="
              relative
              col-span-2
              row-span-1
              min-h-[330px]
              overflow-hidden
              rounded-[16px]
              bg-white

              md:col-span-1
              md:row-span-2
              md:min-h-[540px]
              md:rounded-[20px]
            "
          >

            {/* Product image */}
            <img
              src="/images/itel/powerpulse-turbo60.png"
              alt="PowerPulse Turbo60"
              className="
                absolute
                inset-0
                h-full
                w-full
                object-cover
                object-center
              "
            />

            {/* Optional subtle overlay */}
            <div
              className="
                absolute
                inset-0
                bg-gradient-to-b
                from-white/10
                via-transparent
                to-transparent
              "
            />

            {/* Text overlay */}
            <div
              className="
                absolute
                left-0
                right-0
                top-0
                z-10
                flex
                flex-col
                items-center
                px-4
                pt-7
                text-center

                md:px-5
                md:pt-12
              "
            >
              <h3
                className="
                  max-w-[260px]
                  text-[25px]
                  font-bold
                  leading-[1.05]
                  tracking-[-0.5px]
                  text-[#333]

                  md:text-[32px]
                "
              >
                PowerPulse
                <br />
                Turbo60
              </h3>

              <p
                className="
                  mt-2
                  text-[12px]
                  tracking-wide
                  text-[#777]

                  md:mt-3
                  md:text-[15px]
                "
              >
                Just Fast, Fully Powered
              </p>

              <button
                type="button"
                className="
                  mt-4
                  flex
                  items-center
                  gap-3
                  rounded-full
                  border
                  border-[#222]
                  bg-white/30
                  px-5
                  py-2
                  text-[11px]
                  font-medium
                  text-[#222]
                  backdrop-blur-[2px]
                  transition
                  hover:bg-white/80

                  md:mt-5
                  md:px-6
                  md:py-2.5
                  md:text-[12px]
                "
              >
                Learn More
                <span className="text-[14px]">›</span>
              </button>
            </div>
          </article>

          {/* Other products */}
          {hotProducts.map((product) => (
            <HotProductCard
              key={product.name}
              {...product}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default HotProducts;
