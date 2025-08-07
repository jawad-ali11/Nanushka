import React from "react";
import Image from "next/image";
import { BannerEntry } from "@/src/types/contentful";

type Props = {
  banner: BannerEntry[];
};
const Hero = ({ banner }: Props) => {

const imageUrl =
  "https:" +
  (banner[1]?.fields?.bannerImage &&
    "fields" in banner[1].fields.bannerImage &&
    ((banner[1].fields.bannerImage.fields as unknown) as { file?: { url?: string } })?.file?.url
      ? ((banner[1].fields.bannerImage.fields as unknown) as { file?: { url?: string } })?.file?.url
      : "");
  const imageUrlSmallScreen =
    "https:" +
    (((banner[0].fields.bannerImage.fields as unknown) as { file?: { url?: string } })?.file?.url || "");
  const bannerText = banner[1].fields.title;
  const alt =
    (((banner[1].fields.bannerImage?.fields as unknown) as { file?: { fileName?: string } })?.file?.fileName) || "";
  //  console.log(alt)
    console.log("banner iamge", banner[0]);
  return (
    <div className="relative h-screen max-w-[1440px]">
      <div className=" -z-30 absolute -top-[48px] lgPlus:-top-[72px] w-full">
        <Image
          src={imageUrl}
          alt={alt}
          width={1440}
          height={600}
          className="md:block hidden"
        />
        <Image
          src={imageUrlSmallScreen}
          alt={alt}
          width={1440}
          height={600}
          className="block md:hidden"
        />
      </div>
      <div className="flex px-6  md:items-center h-full md:justify-start justify-center items-start">
        {/* md:items-center md:justify-start md:h-[700px] justify-center items-center h-[1450px] */}
        <p className="md:text-base text-xs ">{typeof bannerText === "string" ? bannerText : ""}</p>
      </div>
    </div>
  );
};

export default Hero;
