import Image from "next/image";
import React from "react";
import anniversryImage from '../../assets/anniversryImage.png'
import { AboutPageEntry } from "@/src/types/contentful";


interface Props {
  data:AboutPageEntry[]
}

const AnniversarySection = ({ data }: Props) => {
  console.log("AnniversarySection data", data);
  return (
    <div className="mt-[60px] md:mt-[83px] border-b pb-12 md:pb-20 flex md:justify-center md:items-center flex-col">
      <div className=" md:w-[470px] pl-4">
        <h1 className=" text-[20px] md:text-[15px]  md:text-center font-light">
          {typeof data[0].fields.anniversaryHeading === "string" ? data[0].fields.anniversaryHeading : ""}
        </h1>
        <p className="whitespace-pre-line w-[450px] font-light leading-[13.56px] py-4 md:py-[35px] md:text-center text-[11px]">
          {typeof data[0].fields.anniversaryDescription === "string" ? data[0].fields.anniversaryDescription : ""}
        </p>
      </div>

      <div>
        <Image 
         src={anniversryImage}
         alt="Anniversary Image"
         width= {1140}
         height={600}
         className="  md:w-[1000px] md:h-[550px] lg:w-[1140px] lg:h-[610px] object-cover"
        />
      </div>
    </div>
  );
};

export default AnniversarySection;
