import React from "react";

function MobileBottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-[100] flex h-[55px] items-center justify-around bg-white/95 shadow-[0_-2px_10px_rgba(0,0,0,0.08)] backdrop-blur md:hidden">
      <a href="#top" className="text-[13px] font-black tracking-[-1px] text-[#f44336]">itel</a>
      <a href="#products" className="text-[7px] text-gray-700">Products</a>
      <a href="#brand" className="text-[7px] text-gray-700">Brand</a>
      <a href="#itel-home" className="text-[7px] text-gray-700">itel Home</a>
      <a href="#support" className="text-[7px] text-gray-700">Support</a>
    </nav>
  );
}

export default MobileBottomNav;
