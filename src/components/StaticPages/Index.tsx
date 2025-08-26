"use client";
import { useEffect, useState } from "react";
import HeaderFilter from "./HeaderFilter";
import ProductCards from "./ProductCards";
import CtaText from "./CtaText";
import { PageData, WomensShopAllFields } from "@/src/types/contentful";

interface Props {
  pageData: PageData;
}
export default function Index({ pageData }: Props) {
  const [gridView, setGridView] = useState(4);
  const fields = pageData.fields as unknown as WomensShopAllFields;
  const [hideNavbar, setHideNavbar] = useState<boolean>(false);
  const [top, setTop] = useState<string>("top-24");
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight;
      const viewportHeight = window.innerHeight;

      if (scrollPosition + viewportHeight >= totalHeight - 100) {
        setHideNavbar(true);
      } else {
        setHideNavbar(false);
      }
       setTop(window.scrollY > 27 ? "top-12 lgPlus:top-[74px]" : "top-24");
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      <div
        className={`sticky   ${top}  z-40 bg-white transition-transform duration-300 ${
          hideNavbar ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <HeaderFilter
          pageData={pageData}
          gridView={gridView}
          setGridView={setGridView}
        />
      </div>

      
      <CtaText
        ctaText={typeof fields.ctaText === "string" ? fields.ctaText : ""}
        description={
          typeof fields.description === "string" ? fields.description : ""
        }
        ctaLink={typeof fields.ctaLink === "string" ? fields.ctaLink : ""}
      />
      <ProductCards
        cardsData={
          Array.isArray(pageData.fields.productCard)
            ? pageData.fields.productCard
            : []
        }
        gridView={gridView}
      />
    </div>
  );
}
