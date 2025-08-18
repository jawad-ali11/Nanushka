import Image from "next/image";
import React from "react";
import fitPredictor from "../assets/fitPredictor.svg";
import Button from "./common/Button";

type ProductFields = {
  productTitle: string;
  productPrice: string | number;
  productDescription: string;
  productColor?: string;
  descriptionHeading?: string;
  descriptionHeadingContent?: string;
  materialsAndCareHeading?: string;
  materialsAndCareHeadingContent?: string;
  shippingDeliveryHeading?: string;
  shippingDeliveryHeadingContent?: string;
};

interface Props {
  productData: ProductFields;
}
const AddToCartSection = ({ productData }: Props) => {
  console.log("productData", productData);
  return (
    <div className=" font-light w-[400px]">
      <div className="flex justify-between text-[#1e1e20]">
        <h2 className="uppercase tracking-[0.6px]">
          {productData.productTitle}
        </h2>
        <p className="text-[13px] tracking-[0.6px]">
          {productData.productPrice}
        </p>
      </div>
      <p className="text-[#1e1e20] text-[11px] pt-[2px] tracking-[0.6px]">
        {productData.productDescription}
      </p>
      <hr className="mt-4 mb-4" />
      <p className="text-[#1e1e20] text-[11px] pb-[2px]">
        {productData.productColor}
      </p>

      <div className="flex items-center cursor-pointer">
        <Image
          src={fitPredictor}
          alt="fit predictor logo"
          width={13}
          height={13}
          className="mr-[6px]"
        />
        <p className=" font-helvetica-neue font-medium text-[12px] text-[#1e1e20] mr-[6px] ">
          FIT PREDICTOR
        </p>
        <p className="text-[12px] underline text-[#1e1e20] font-normal font-helvetica-neue">
          Calculate your size
        </p>
      </div>

      <div className="pt-4 flex justify-between">
        <div className="flex gap-8">
          <p className="text-[11px] text-[#1e1e2099] line-through">XXS</p>
          <p className="text-[11px] text-[#1e1e2099] line-through">XS</p>
          <p className="text-[11px] text-[#1e1e2099] line-through">S</p>
          <p className="text-[11px] text-[#1e1e20] underline underline-offset-4">
            M
          </p>
          <p className="text-[11px] text-[#1e1e2099] line-through">L</p>
          <p className="text-[11px] text-[#1e1e2099] line-through">XL</p>
        </div>
        <div>
          <p className="text-[#1e1e20] text-[11px] cursor-pointer hover:underline underline-offset-[3px]">
            Size Guide
          </p>
        </div>
      </div>

      <Button
        text={"Add to cart"}
        btnClassName={
          "text-[11px] bg-[#1e1e20] mt-10 text-white w-[398px] h-[45px]"
        }
        loadingEnabled={true}
      />
    </div>
  );
};

export default AddToCartSection;
