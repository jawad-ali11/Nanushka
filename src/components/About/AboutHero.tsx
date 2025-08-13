import Image from "next/image";
import React from "react";
interface HeroImage {
  fields: {
    title: string;
    file: {
      url: string;
      details: {
        image: {
          width: number;
          height: number;
        };
      };
    };
  };
}
interface AboutHeroFields {
  title: string;
  desc: string;
  heroImage: HeroImage[];
}

interface Props {
  data: { fields: AboutHeroFields }[];
}
const AboutHero = ({ data }: Props) => {
    if (!data?.length) return null;
  return (
    <div className="flex md:flex-row flex-col-reverse">
      <div className="text-[#1e1e20] flex  justify-center items-center w-full md:w-1/2">
        <div className="lg:w-[61.5%] w-full border-b md:border-none  px-4 pt-7 pb-16 md:pb-0 md:pt-0">
          <h2 className="uppercase text-start tracking-[0.6px] font-light">{data[0].fields.title}</h2>
          <p className="whitespace-pre-line leading-[1.6] text-[11px] font-light mt-4 tracking-[0.352px]">
            {data[0].fields.desc}
          </p>
        </div>
      </div>
      <div className="w-full md:w-1/2 mt-[43px] lgPlus:mt-0">
        <Image
          src={`https:${data[0].fields.heroImage[0].fields.file.url}`}
          alt={data[0].fields.heroImage[0].fields.title}
          width={data[0].fields.heroImage[0].fields.file.details.image.width}
          height={data[0].fields.heroImage[0].fields.file.details.image.height}
          className="w-full"
        />
      </div>
    </div>
  );
};

export default AboutHero;
