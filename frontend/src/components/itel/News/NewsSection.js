import React from "react";
import NewsList from "./NewsList";

const news = [
  "ITEL X PANTONE COLOR OF THE YEAR 2026 SMART ACCESSORIES PARTNERSHIP...",
  "itel's BudsNeo 3 Crowned Golden Winner at French Design Awards for Sleek Design and...",
  "itel Nigeria Hosts Smart Ring Fans Experience Hangout at itel Home Store in Lagos",
  "itel Launches Power 70 Smartphone: Redefining Long-lasting Battery with...",
];

function NewsSection() {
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

          {/* Pantone image */}
          <div
            className="
              order-1
              w-full
              md:order-2
            "
          >
            <img
              src="/images/itel/news-pantone.jpg"
              alt="itel Pantone Color of the Year 2026"
              className="
                block
                aspect-square
                w-full
                rounded-[24px]
                object-cover

                md:rounded-[28px]
              "
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default NewsSection;
