import React from "react";
import Image from "next/image";
import { BannerEntry } from "@/src/types/contentful";
import Link from "next/link";

type Props = {
  banner: BannerEntry[];
};
const Hero = ({ banner }: Props) => {
  const imageUrl =
    "https:" +
    (banner[0]?.fields?.bannerImage &&
    "fields" in banner[0].fields.bannerImage &&
    (
      banner[0].fields.bannerImage.fields as unknown as {
        file?: { url?: string };
      }
    )?.file?.url
      ? (
          banner[0].fields.bannerImage.fields as unknown as {
            file?: { url?: string };
          }
        )?.file?.url
      : "");
  const imageUrlSmallScreen =
    "https:" +
    ((
      banner[0].fields.bannerSmallScreen.fields as unknown as {
        file?: { url?: string };
      }
    )?.file?.url || "");
  const bannerText = banner[0].fields.title;
  const alt =
    (
      banner[0].fields.bannerImage?.fields as unknown as {
        file?: { fileName?: string };
      }
    )?.file?.fileName || "";
  //  console.log(alt)
  return (
    <div className="relative cursor-pointer ">
      <Link href={"/collections/" + banner[0].fields.slug}>
        <div className="   -top-[48px]  lgPlus:-top-[72px]  ">
          <Image
            src={imageUrl}
            alt={alt}
            width={1440}
            height={600}
            className="md:block hidden w-[-webkit-fill-available]"
          />
          <Image
            src={imageUrlSmallScreen}
            alt={alt}
            width={1440}
            height={600}
            className="block md:hidden"
          />
        </div>
        <div className="flex px-6 absolute -top-5 md:-top-0   md:items-center h-full md:justify-start justify-center w-[-webkit-fill-available] md:w-[100vh]    items-end">
          {/* md:items-center md:justify-start md:h-[700px] justify-center items-center h-[1450px] */}
          <p className="md:text-base font-light text-xs  ">
            {typeof bannerText === "string" ? bannerText : ""}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default Hero;
