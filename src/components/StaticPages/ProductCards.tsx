"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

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

type ProductCardData = {
  fields: ProductFields;
};

interface ProductCardsProps {
  cardsData: ProductCardData[];
  gridView?: number;
}

export default function ProductCards({ cardsData, gridView }: ProductCardsProps) {
  return (
    <div className="border-b pb-32 z-10">
      <div className={` grid pt-8 grid-cols-2  mdPlus:grid-cols-4  ${gridView === 4 ? "mdPlus:grid-cols-4 pt-8 gap-y-6  gap-x-[2px] "  : "mdPlus:grid-cols-8 gap-y-2 gap-x-1" }`}>
        {cardsData.map((card, index) => {
          const images = [
            card.fields.productImage?.fields?.file?.url
              ? "https:" + card.fields.productImage.fields.file.url
              : null,
            card.fields.image2?.fields?.file?.url
              ? "https:" + card.fields.image2.fields.file.url
              : null,
            card.fields.image3?.fields?.file?.url
              ? "https:" + card.fields.image3.fields.file.url
              : null,
          ].filter((url): url is string => Boolean(url));

          return <ProductCard key={index} card={card} images={images} gridView={gridView} />;
        })}
      </div>
    </div>
  );
}

interface ProductCardProps {
  card: ProductCardData;
  images: string[];
  gridView: number | undefined;
}

function ProductCard({ card, images, gridView }: ProductCardProps) {
  const [imageIndex, setImageIndex] = useState<number>(0);
  const [, setSwipeDirection] = useState<"left" | "right" | null>(null);
  const startX = useRef<number>(0);
  const lastChangeTime = useRef<number>(0);
  const cooldown = 500; 
  console.log("card===", card);

  const changeImage = (direction: "next" | "prev") => {
    if (images.length <= 1) return;

    const now = Date.now();
    if (now - lastChangeTime.current < cooldown) return;
    lastChangeTime.current = now;

    if (direction === "next" && imageIndex < images.length - 1) {
      setSwipeDirection("left");
      setTimeout(() => {
        setImageIndex((prev) => prev + 1);
        setSwipeDirection(null);
      }, 300); // match transition duration
    }

    if (direction === "prev" && imageIndex > 0) {
      setSwipeDirection("right");
      setTimeout(() => {
        setImageIndex((prev) => prev - 1);
        setSwipeDirection(null);
      }, 300);
    }
  };

  const isTouchpadScroll = (e: React.WheelEvent) => {
    return e.deltaMode === 0 && Math.abs(e.deltaX) < 20;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (images.length <= 1) return;
    if (!isTouchpadScroll(e)) return;

    if ( e.deltaX > 0) {
      changeImage("next");
    } else {
      changeImage("prev");
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (images.length <= 1) return;
    startX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (images.length <= 1) return;
    const endX = e.changedTouches[0].clientX;
      const deltaX = startX.current - endX;

    if (deltaX > 15) {
      changeImage("next");
    } else if (deltaX < -15) {
      changeImage("prev");
    }
  };

  return (
    <Link href={ "/products/" + card.fields.slug}>
    <div
      className="cursor-pointer"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="group relative overflow-hidden  ">
        <div
          className={`flex transition-transform duration-500 ease-in-out`}
          style={{
             transform: `translateX(-${imageIndex * 100}%)`,
          }}
        >
          {images.map((img, i) => (
            <Image
              key={i}
              src={img}
              alt={card.fields.productTitle}
              width={353}
              height={446}
              className={`flex-shrink-0 w-[-webkit-fill-available] ${gridView === 8 ? "w-[175px] h-[218px]" : ''}`}
            />
          ))}
        </div>

        {images.length > 1 && (
          <div className="group-hover:flex hidden gap-1.5 absolute bottom-4 left-6">
            {images.map((_, i) => (
              <div
                key={i}
                className={`h-[5px] w-[5px] rounded-full ${
                  i === imageIndex ? "bg-black" : "bg-gray-400"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className={`text-[11px] font-light tracking-[0.352px] text-[#1e1e20] sm:px-6 px-3 pt-2 sm:pt-3 ${gridView === 8 ? "hidden" : "block"}`}>
        <div className="flex justify-between pb-[2px]">
          <p className="hover:underline underline-offset-2 uppercase">
            {card.fields.productTitle}
          </p>
          <p>{card.fields.productPrice}</p>
        </div>
        <p>{card.fields.productDescription}</p>
      </div>
    </div>
    </Link>
  );
}
