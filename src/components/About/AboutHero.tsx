import { AboutPageEntry } from "@/src/types/contentful";
import Image from "next/image";
import React from "react";

interface Props {
  data: AboutPageEntry[];
}
const AboutHero = ({ data }: Props) => {
  if (!data?.length) return null;

  const { title, desc, heroImage } = data[0].fields as {
    title: string;
    desc: string;
    heroImage: Array<{
      fields: {
        file: {
          url: string;
          details?: {
            image?: {
              width?: number;
              height?: number;
            };
          };
        };
        title?: string;
      };
    }>;
  };
  return (
    <div className="flex md:flex-row flex-col-reverse">
      <div className="text-[#1e1e20] flex  justify-center items-center w-full md:w-1/2">
        <div className="lg:w-[61.5%] w-full border-b md:border-none  px-4 pt-7 pb-16 md:pb-0 md:pt-0">
          <h2 className="uppercase text-start tracking-[0.6px] font-light">
            {typeof title === "string" ? title : ""}
          </h2>
          <p className="whitespace-pre-line leading-[1.6] text-[11px] font-light mt-4 tracking-[0.352px]">
            {typeof desc === "string" ? desc : ""}
          </p>
        </div>
      </div>
      <div className="w-full md:w-1/2 mt-[43px] lgPlus:mt-0">
        <Image
          src={`https:${heroImage?.[0]?.fields?.file?.url ?? ""}`}
          alt={heroImage?.[0]?.fields?.title ?? ""}
          width={heroImage?.[0]?.fields?.file?.details?.image?.width ?? 0}
          height={heroImage?.[0]?.fields?.file?.details?.image?.height ?? 0}
          className="w-full"
        />
      </div>
    </div>
  );
};

export default AboutHero;
