"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";

type ProductImage = {
  fields?: {
    file?: { url?: string };
  };
};

type ProductFields = {
  productImage?: ProductImage;
  image2?: ProductImage;
  image3?: ProductImage;
  productTitle: string;
  productPrice: string | number;
  productDescription: string;
  slug: string;
};

interface Props {
  productData: ProductFields;
}
const ImageSection = ({ productData }: Props) => {
  const [position, setPosition] = useState("fixed");
  useEffect(() => {
      const handleScroll = () => {
        const scrollPosition = window.scrollY;
        const totalHeight = document.documentElement.scrollHeight;
        const viewportHeight = window.innerHeight;
  
        if (scrollPosition + viewportHeight >= totalHeight - 100) {
          setPosition("static");
        } else {
          setPosition("fixed");
        }
      };
  
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);
  const images = [
    productData.productImage?.fields?.file?.url
      ? "https:" + productData.productImage.fields.file.url
      : null,
    productData.image2?.fields?.file?.url
      ? "https:" + productData.image2.fields.file.url
      : null,
    productData.image3?.fields?.file?.url
      ? "https:" + productData.image3.fields.file.url
      : null,
  ].filter((url): url is string => Boolean(url));

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className=" ">
      {images.length > 1 && (
        <div className={`fixed top-[52%] flex flex-col gap-4`}>
          {images.map((_, i) => (
            <div
              key={i}
              className={`h-[4px] w-[4px] rounded-full ml-8 transition-colors duration-300 ${
                i === activeIndex ? "bg-black" : "bg-gray-400"
              }`}
            />
          ))}
        </div>
      )}

      <div className="w-full   flex flex-col lg:gap-0 gap-4 ">
        {images.map((img, i) => (
          <Image
            key={i}
            src={img}
            alt={" Product Image " + (i + 1)}
            width={1440}
            height={1800}
            quality={100}
            className={` w-full object-cover`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSection;
