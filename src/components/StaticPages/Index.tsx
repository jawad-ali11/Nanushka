"use client";
import { useState } from "react";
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

  return (
    <div>
      <div className="sticky top-[70px] pb-5  z-40 bg-white">
        <HeaderFilter
          pageData={pageData}
          gridView={gridView}
          setGridView={setGridView}
        />
      </div>
      <CtaText
        ctaText={
          typeof fields.ctaText === "string"
            ? fields.ctaText
            : ""
        }
        description={
          typeof fields.description === "string"
            ? fields.description
            : ""
        }
        ctaLink={
          typeof fields.ctaLink === "string"
            ? fields.ctaLink
            : ""
        }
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
