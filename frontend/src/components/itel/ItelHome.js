import React from "react";

function ItelHome() {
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
          itel Home
        </h2>


        {/* Image container */}
        <div
          className="
            relative
            mx-auto
            w-full
            overflow-hidden
            rounded-[12px]
            bg-[#f5f5f5]

            md:rounded-[18px]
          "
        >

          {/* Store image */}
          <img
            src="/images/itel/itel-home.jpg"
            alt="itel Home store"
            className="
              block
              h-[175px]
              w-full
              object-cover

              md:h-[390px]
            "
          />


          {/* Subtle bottom overlay */}
          <div
            className="
              absolute
              inset-x-0
              bottom-0
              h-[35%]
              bg-gradient-to-t
              from-white/20
              to-transparent
            "
          />


          {/* Image content */}
          <div
            className="
              absolute
              inset-x-0
              bottom-3
              flex
              flex-col
              items-center
              text-center
              text-[#111]

              md:bottom-7
            "
          >

            <p
              className="
                mb-1
                text-[7px]
                font-semibold
                leading-tight

                md:mb-2
                md:text-[13px]
              "
            >
              itel Home provides reliable customer service
            </p>


            <button
              type="button"
              className="
                flex
                items-center
                gap-3
                rounded-full
                border
                border-[#333]
                bg-white/90
                px-3
                py-1
                text-[6px]
                transition
                hover:bg-white

                md:gap-5
                md:px-[14px]
                md:py-[6px]
                md:text-[9px]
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