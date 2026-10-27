import React from "react";

function FeaturedProduct({ name, description, image }) {
  return (
    <article
      className="
        col-span-2
        flex
        min-h-[148px]
        items-center
        justify-between
        overflow-hidden
        rounded-[14px]
        bg-white
        px-5
        py-3

        md:col-span-3
        md:min-h-[340px]
        md:rounded-[22px]
        md:px-[58px]
        md:py-6
      "
    >
      {/* Text */}
      <div
        className="
          relative
          z-10
          w-[42%]

          md:w-[48%]
        "
      >
        <h3
          className="
            mb-1
            text-[12px]
            font-bold
            leading-tight
            tracking-[-0.3px]
            text-[#353535]

            md:mb-3
            md:text-[32px]
            md:tracking-[-0.8px]
          "
        >
          {name}
        </h3>

        <p
          className="
            mb-3
            text-[7px]
            text-[#777]

            md:mb-5
            md:text-[14px]
          "
        >
          {description}
        </p>

        <button
          type="button"
          className="
            flex
            items-center
            gap-5
            rounded-full
            border
            border-[#222]
            bg-white
            px-4
            py-[5px]
            text-[7px]
            font-normal
            text-[#222]
            transition
            hover:bg-[#f5f5f5]

            md:gap-8
            md:px-[18px]
            md:py-[8px]
            md:text-[12px]
          "
        >
          <span>Learn More</span>

          <span className="text-[11px] md:text-[15px]">
            ›
          </span>
        </button>
      </div>

      {/* Product image */}
      <div
        className="
          flex
          h-[145px]
          w-[57%]
          items-center
          justify-center

          md:h-[320px]
          md:w-[52%]
        "
      >
        <img
          src={image}
          alt={name}
          className="
            h-full
            w-full
            object-contain
          "
        />
      </div>
    </article>
  );
}

export default FeaturedProduct;
