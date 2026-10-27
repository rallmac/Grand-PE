import React from "react";
import ItelHeader from "../components/itel/ItelHeader";
import ItelHero from "../components/itel/ItelHero";
import NewProducts from "../components/itel/NewProducts/NewProducts";
import HotProducts from "../components/itel/HotProducts/HotProducts";
import ExploreItel from "../components/itel/ExploreItel";
import ItelHome from "../components/itel/ItelHome";
import NewsSection from "../components/itel/News/NewsSection";
import ItelFooter from "../components/itel/ItelFooter";
import MobileBottomNav from "../components/itel/MobileBottomNav";
import BackToTop from "../components/itel/BackToTop";

function Itel() {
  return (
    <div id="top" className="min-h-screen w-full overflow-x-hidden bg-white font-sans text-[#292929]">
      <ItelHeader />
      <main>
        <ItelHero />
        <NewProducts />
        <HotProducts />
        <ExploreItel />
        <ItelHome />
        <NewsSection />
      </main>
      <ItelFooter />
      <MobileBottomNav />
      <BackToTop />
    </div>
  );
}

export default Itel;
