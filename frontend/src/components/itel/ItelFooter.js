import React from "react";

const columns = [
  {
    title: "PRODUCTS",
    links: ["P40", "L4350", "T1 Neo", "Able2", "Star200"],
  },
  {
    title: "SUPPORT",
    links: [
      "Carlcare Service",
      "Downloads",
      "Why Carlcare",
      "Repair Appointment",
      "Download Carlcare",
    ],
  },
  {
    title: "ABOUT itel",
    links: [
      "About Us",
      "Press Room",
      "Partnership",
      "Contact Us",
    ],
  },
  {
    title: "LOCATOR",
    links: [
      "itel Home",
      "KeeKed",
      "itel Energy",
    ],
  },
];

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 fill-current"
      aria-hidden="true"
    >
      <path d="M14 8h3V4h-3c-3.31 0-5 1.69-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9c0-.67.33-1 1-1Z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 fill-current"
      aria-hidden="true"
    >
      <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.25l-4.9-6.39L6.47 22H3.36l7.24-8.28L2.8 2h6.41l4.43 5.86L18.9 2Zm-1.1 17.7h1.73L8.29 4.18H6.43L17.8 19.7Z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 fill-current"
      aria-hidden="true"
    >
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.8V8.2l6.4 3.8-6.4 3.8Z" />
    </svg>
  );
}

function SocialLinks() {
  return (
    <div className="mt-5 flex items-center gap-4">
      <a
        href="#facebook"
        aria-label="Facebook"
        className="
          flex h-9 w-9
          items-center justify-center
          rounded-full
          bg-[#666]
          text-[#222]
          transition
          hover:bg-white
        "
      >
        <FacebookIcon />
      </a>

      <a
        href="#twitter"
        aria-label="Twitter / X"
        className="
          flex h-9 w-9
          items-center justify-center
          rounded-full
          bg-[#666]
          text-[#222]
          transition
          hover:bg-white
        "
      >
        <TwitterIcon />
      </a>

      <a
        href="#youtube"
        aria-label="YouTube"
        className="
          flex h-9 w-9
          items-center justify-center
          rounded-full
          bg-[#666]
          text-[#222]
          transition
          hover:bg-white
        "
      >
        <YoutubeIcon />
      </a>
    </div>
  );
}

function ItelFooter() {
  return (
    <footer
      id="support"
      className="bg-[#2d2d2d] text-white"
    >

      {/* =========================================================
          DESKTOP FOOTER
      ========================================================== */}
      <div
        className="
          mx-auto
          hidden
          w-full
          max-w-[1200px]
          px-5
          py-[48px]

          md:block
          lg:px-0
        "
      >
        <div
          className="
            grid
            grid-cols-4
            gap-8

            lg:grid-cols-[1fr_1.25fr_1fr_1fr_1.45fr]
            lg:gap-0
          "
        >

          {/* Footer link columns */}
          {columns.map((column) => (
            <div
              key={column.title}
              className="pr-8"
            >
              <h3
                className="
                  mb-5
                  text-[15px]
                  font-bold
                  leading-none
                  text-white
                  lg:text-[16px]
                "
              >
                {column.title}
              </h3>

              <div className="flex flex-col gap-[11px]">
                {column.links.map((link) => (
                  <a
                    href={`#${link}`}
                    key={link}
                    className="
                      w-fit
                      text-[13px]
                      leading-[1.2]
                      text-[#9a9a9a]
                      transition
                      hover:text-white

                      lg:text-[14px]
                    "
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}

          {/* Follow Us */}
          <div
            className="
              border-l
              border-[#5b5b5b]
              pl-8
            "
          >
            <h3
              className="
                text-[15px]
                font-bold
                leading-none
                text-white
                lg:text-[16px]
              "
            >
              Follow Us
            </h3>

            <p
              className="
                mt-4
                whitespace-nowrap
                text-[13px]
                text-[#999]
                lg:text-[14px]
              "
            >
              We want to hear from you!
            </p>

            <SocialLinks />

            <div className="mt-9">
              <h3
                className="
                  text-[15px]
                  font-bold
                  leading-none
                  text-white
                  lg:text-[16px]
                "
              >
                Email Us
              </h3>

              <a
                href="mailto:publicrelations@itel-mobile.com"
                className="
                  mt-4
                  block
                  whitespace-nowrap
                  text-[13px]
                  text-[#999]
                  transition
                  hover:text-white

                  lg:text-[14px]
                "
              >
                publicrelations@itel-mobile.com
              </a>
            </div>
          </div>

        </div>
      </div>


      {/* =========================================================
          MOBILE FOOTER
      ========================================================== */}
      <div
        className="
          block
          px-3
          py-5

          md:hidden
        "
      >

        {columns.map((column) => (
          <details
            key={column.title}
            className="
              border-b
              border-[#555]
            "
          >
            <summary
              className="
                flex
                min-h-[42px]
                cursor-pointer
                list-none
                items-center
                justify-between
                text-[10px]
                font-bold
                tracking-wide
                text-white

                [&::-webkit-details-marker]:hidden
              "
            >
              <span>{column.title}</span>

              <span
                className="
                  text-[16px]
                  font-normal
                  text-[#999]
                "
              >
                +
              </span>
            </summary>

            <div
              className="
                flex
                flex-col
                gap-2
                px-1
                pb-4
              "
            >
              {column.links.map((link) => (
                <a
                  href={`#${link}`}
                  key={link}
                  className="
                    text-[9px]
                    text-[#999]
                    transition
                    hover:text-white
                  "
                >
                  {link}
                </a>
              ))}
            </div>
          </details>
        ))}

        {/* Mobile social section */}
        <div className="px-1 pt-6">

          <h3
            className="
              text-[11px]
              font-bold
              text-white
            "
          >
            Follow Us
          </h3>

          <p
            className="
              mt-2
              text-[9px]
              text-[#999]
            "
          >
            We want to hear from you!
          </p>

          <div className="mt-4">
            <SocialLinks />
          </div>

          <div className="mt-6">

            <h3
              className="
                text-[11px]
                font-bold
                text-white
              "
            >
              Email Us
            </h3>

            <a
              href="mailto:publicrelations@itel-mobile.com"
              className="
                mt-2
                block
                break-all
                text-[9px]
                text-[#999]
              "
            >
              publicrelations@itel-mobile.com
            </a>

          </div>

        </div>
      </div>


      {/* =========================================================
          COPYRIGHT BAR
      ========================================================== */}
      <div
        className="
          border-t
          border-[#383838]
          bg-[#242424]
          px-3
          py-4
          text-left
          text-[8px]
          leading-relaxed
          text-[#858585]

          md:px-5
          md:py-[18px]
          md:text-[13px]
        "
      >
        <div className="mx-auto w-full max-w-[1200px]">
          <span>
            Privacy Policy
          </span>

          <span className="mx-2">
            |
          </span>

          <span>
            Terms of Use
          </span>

          <span className="mx-2">
            |
          </span>

          <span>
            Copyright ©2025 ITEL MOBILE LIMITED. All Right Reserved.
          </span>
        </div>
      </div>

    </footer>
  );
}

export default ItelFooter;
