"use client";
import React, { useState } from "react";
import rightArrom from "../assets/rightArrow.svg";
import Image from "next/image";
type ProductFields = {
  descriptionHeading?: string;
  descriptionHeadingContent?: string;
  materialsAndCareHeading?: string;
  materialsAndCareHeadingContent?: string;
  shippingDeliveryHeading?: string;
  shippingDeliveryContent?: string;
};

interface Props {
  productData: ProductFields;
}
const ProductAccordion = ({ productData }: Props) => {
  const [open, setIsOpen] = useState<boolean[]>([true, false, false]);
  const data = [
    {
      heading: productData.descriptionHeading,
      content: productData.descriptionHeadingContent,
    },
    {
      heading: productData.materialsAndCareHeading,
      content: productData.materialsAndCareHeadingContent,
    },
    {
      heading: productData.shippingDeliveryHeading,
      content: productData.shippingDeliveryContent,
    },
  ];
  return (
    <div className="w-[400px] mt-4">
      {data.map((item, ind) => (
        <div className="border-b" key={ind}>
          <div
            className="flex items-center justify-between pt-4 pb-4 pr-2 cursor-pointer"
            onClick={() =>
              setIsOpen((prev) => {
                const newState = [...prev];
                newState[ind] = !newState[ind];
                return newState;
              })
            }
          >
            <h2 className="text-[#1e1e20] font-light text-[11px]  ">
              {item.heading}
            </h2>
            <Image
              src={rightArrom}
              alt="right arrow"
              width={6}
              height={10}
              className={`${
                open[ind] ? "rotate-90" : ""
              } transition-transform duration-300`}
            />
          </div>
          {open[ind] && (
            <p className="text-[#1e1e20] font-light text-[11px] whitespace-pre-line pb-8 tracking-[0.352px]">
              {item.content}
            </p>
          )}
        </div>
      ))}
    </div>
  );
};

export default ProductAccordion;
