import React from "react";
import { useNavigate } from "react-router-dom";

function ItelHome() {
  const navigate = useNavigate();

  return (
    <section
      id="itel-home"
      className="
        bg-white
        px-3
        pb-8
        pt-7

        md:px-6
        md:pb-[65px]
        md:pt-[48px]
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
            mb-6
            text-center
            text-[20px]
            font-bold
            tracking-[-0.3px]
            text-[#111]

            md:mb-[42px]
            md:text-[30px]
            md:tracking-[-0.6px]
          "
        >
          itel Solar Solutions
        </h2>


        {/* Image container */}
        <div
          className="
            relative
            mx-auto
            w-full
            overflow-hidden
            rounded-[12px]
            bg-[#f7f7f7]

            md:rounded-[18px]
          "
        >

          {/* Product image */}
          <button
            type="button"
            onClick={() => navigate("/all-products")}
            className="flex w-full items-center justify-center px-4 py-6 md:px-10 md:py-10"
            aria-label="View solar products"
          >
            <img
              src="/images/itel/ITEL%20Power%20Tank.png"
              alt="itel Power Tank solar power system"
              className="
                block
                h-[220px]
                w-full
                max-w-[900px]
                object-contain
                object-center

                sm:h-[300px]
                md:h-[420px]
                lg:h-[480px]
              "
            />
          </button>


          {/* Image content */}
          <div
            className="
              flex
              flex-col
              items-center
              px-4
              pb-6
              text-center
              text-[#1a1a1a]

              md:pb-8
            "
          >

            <p
              className="
                mb-3
                max-w-[420px]
                text-[12px]
                font-semibold
                leading-tight

                md:mb-4
                md:max-w-none
                md:text-[16px]
              "
            >
              Reliable solar power solutions for homes, shops, and businesses
            </p>


            <button
              type="button"
              onClick={() => navigate("/all-products")}
              className="
                flex
                items-center
                gap-3
                rounded-full
                border
                border-[#333]
                bg-white
                px-5
                py-2
                text-[10px]
                transition
                hover:bg-[#f5f5f5]

                md:gap-5
                md:px-[18px]
                md:py-[9px]
                md:text-[12px]
              "
            >
              <span>Learn More</span>
              <span>›</span>
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default ItelHome;
