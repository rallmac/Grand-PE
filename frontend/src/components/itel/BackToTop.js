import React, { useEffect, useState } from "react";

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 350);
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-[68px] right-2.5 z-[90] flex h-[27px] w-[27px] items-center justify-center rounded-full bg-[#ff4b1f] text-[11px] text-white shadow-md md:bottom-[22px] md:right-[18px] md:h-[34px] md:w-[34px] md:text-base"
    >
      ↑
    </button>
  );
}

export default BackToTop;
