import React from "react";
import { useNavigate } from "react-router-dom";
import NewsList from "./NewsList";

const news = [
  "ITEL SOLAR POWERS HOMES AND BUSINESSES WITH RELIABLE ENERGY SOLUTIONS...",
  "Discover the right inverter and battery combination for uninterrupted backup power...",
  "itel's solar panels deliver efficient performance for modern homes and small businesses",
  "From portable power to full backup systems, itel solar keeps you powered every day...",
];

function NewsSection() {
  const navigate = useNavigate();

  return (
    <section
      className="
        bg-white
        px-4
        pb-12
        pt-8

        md:px-6
        md:pb-[65px]
        md:pt-[42px]
      "
    >
      <div
        className="
          mx-auto
          w-full
          max-w-[1200px]
        "
      >

        {/* Section title */}
        <h2
          className="
            mb-10
            text-center
            text-[25px]
            font-bold
            leading-none
            tracking-[-0.5px]
            text-[#111]

            md:mb-[48px]
            md:text-[34px]
          "
        >
          News
        </h2>

        {/* News content */}
        <div
          className="
            flex
            flex-col
            gap-7

            md:grid
            md:grid-cols-[1.05fr_1fr]
            md:items-start
            md:gap-[72px]
          "
        >

          {/* News list */}
          <div className="order-2 md:order-1">
            <NewsList items={news} />
          </div>

          {/* Product highlight image */}
          <div
            className="
              order-1
              w-full
              md:order-2
            "
          >
            <button
              type="button"
              onClick={() => navigate("/all-products")}
              className="block w-full overflow-hidden rounded-[24px] bg-[#f5f5f5] md:rounded-[28px]"
              aria-label="View all products"
            >
              <img
                src="/images/itel/itel_power_tank_solar_power.png"
                alt="itel solar power equipment"
                className="
                  block
                  aspect-[4/5]
                  w-full
                  object-contain
                  object-center
                  p-4

                  md:aspect-square
                  md:p-6
                "
              />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

export default NewsSection;
