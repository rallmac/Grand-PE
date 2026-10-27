import React from "react";

function ItelHeader() {
  return (
    <header className="relative z-50 w-full bg-white">

      {/* =====================================================
          DESKTOP TOP BAR
      ====================================================== */}
      <div className="hidden h-[30px] border-b border-[#eeeeee] bg-[#f7f7f7] md:block">
        <div className="mx-auto flex h-full w-full max-w-[1280px] items-center justify-end px-4">
          <div className="flex items-center gap-5 text-[10px] text-[#555]">
            <a
              href="#signin"
              className="transition hover:text-[#f44336]"
            >
              ♙ Sign In
            </a>

            <a
              href="#global"
              className="transition hover:text-[#f44336]"
            >
              ◉ Global
            </a>
          </div>
        </div>
      </div>


      {/* =====================================================
          MAIN HEADER
      ====================================================== */}
      <div
        className="
          mx-auto
          flex
          h-[54px]
          w-full
          items-center
          justify-between
          px-4

          md:h-[72px]
          md:max-w-[1280px]
          md:px-4
        "
      >

        {/* Logo */}
        <a
          href="#top"
          aria-label="itel Home"
          className="
            text-[25px]
            font-black
            leading-none
            tracking-[-2.5px]
            text-[#f44336]

            md:text-[30px]
            md:tracking-[-3px]
          "
        >
          itel
        </a>


        {/* Desktop navigation */}
        <nav
          className="
            ml-auto
            mr-12
            hidden
            items-center
            gap-10
            text-[13px]
            text-[#333]

            md:flex
            lg:gap-[46px]
            lg:text-[14px]
          "
        >
          <a
            href="#products"
            className="transition hover:text-[#f44336]"
          >
            Products
          </a>

          <a
            href="#brand"
            className="transition hover:text-[#f44336]"
          >
            Brand
          </a>

          <a
            href="#itel-home"
            className="transition hover:text-[#f44336]"
          >
            itel Home
          </a>

          <a
            href="#support"
            className="transition hover:text-[#f44336]"
          >
            Support
          </a>
        </nav>


        {/* Actions */}
        <div className="flex items-center gap-3">

          {/* Search */}
          <button
            type="button"
            aria-label="Search"
            className="
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-full
              text-[22px]
              text-[#333]
              transition
              hover:bg-[#f5f5f5]
            "
          >
            ⌕
          </button>


          {/* Mobile menu */}
          <button
            type="button"
            aria-label="Open menu"
            className="
              flex
              h-8
              w-8
              items-center
              justify-center
              text-[21px]
              text-[#333]

              md:hidden
            "
          >
            ☰
          </button>

        </div>

      </div>
    </header>
  );
}

export default ItelHeader;
