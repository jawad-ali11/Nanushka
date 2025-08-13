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
  const [open, setIsOpen] = useState<boolean[]>([false, false, false]);
  return (
    <div className="w-[400px]">
      <div className="border-b">
        <div
          className="flex items-center justify-between pt-8 pb-4 pr-2 cursor-pointer"
          onClick={() =>
            setIsOpen((prev) => {
              const newState = [...prev];
              newState[0] = !newState[0];
              return newState;
            })
          }
        >
          <h2 className="text-[#1e1e20] text-[11px]  ">
            {productData.descriptionHeading}
          </h2>
          <Image
            src={rightArrom}
            alt="right arrow"
            width={6}
            height={10}
            className={`${
              open[0] ? "rotate-90" : ""
            } transition-transform duration-300`}
          />
        </div>
        {open[0] && (
          <p className="text-[#1e1e20] text-[11px] whitespace-pre-line pb-8 tracking-[0.352px]">
            {productData.descriptionHeadingContent}
          </p>
        )}
      </div>

      {/* ----------- Materials and Care Section ----------- */}
      <div className="border-b">
        <div
          className="flex items-center justify-between pt-8 pb-4 pr-2 cursor-pointer"
          onClick={() =>
            setIsOpen((prev) => {
              const newState = [...prev];
              newState[1] = !newState[1];
              return newState;
            })
          }
        >
          <h2 className="text-[#1e1e20] text-[11px]  ">
            {productData.materialsAndCareHeading}
          </h2>
          <Image
            src={rightArrom}
            alt="right arrow"
            width={6}
            height={10}
            className={`${
              open[1] ? "rotate-90" : ""
            } transition-transform duration-300`}
          />
        </div>
        {open[1] && (
          <p className="text-[#1e1e20] text-[11px] whitespace-pre-line pb-8 tracking-[0.352px]">
            {productData.materialsAndCareHeadingContent}
          </p>
        )}
      </div>

      {/* ----------- Shipping and Delivery Section ----------- */}
      <div className="border-b">
        <div
          className="flex items-center justify-between pt-8 pb-4 pr-2 cursor-pointer"
          onClick={() =>
            setIsOpen((prev) => {
              const newState = [...prev];
              newState[2] = !newState[2];
              return newState;
            })
          }
        >
          <h2 className="text-[#1e1e20] text-[11px]  ">
            {productData.shippingDeliveryHeading}
          </h2>
          <Image
            src={rightArrom}
            alt="right arrow"
            width={6}
            height={10}
            className={`${
              open[2] ? "rotate-90" : ""
            } transition-transform duration-300`}
          />
        </div>
        {open[2] && (
          <p className="text-[#1e1e20] text-[11px] whitespace-pre-line pb-8 tracking-[0.352px]">
            {productData.shippingDeliveryContent}
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductAccordion;
