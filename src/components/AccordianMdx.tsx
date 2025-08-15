"use client";
import React, { useState } from "react";
import rightArrow from "../assets/rightArrow.svg";
import Image from "next/image";

interface Props {
  title: string;
  children: React.ReactNode;
}
const AccordianMdx = ({ title, children }: Props) => {
  const [open, setIsOpen] = useState<boolean>(false);
  return (
    <div className="border-b pb-1">
      <div
        className="flex  pr-[6px] justify-between   cursor-pointer"
        onClick={() => setIsOpen(!open)}
      >
        <p className="text-[11px] text-[#1e1e20] tracking-[0.352px]">{title}</p>
        <Image
          src={rightArrow}
          alt="drop down"
          width={4.8}
          height={8}
          className={`${
            open ? "rotate-90" : ""
          }  transition-transform duration-300 m-0 `}
        />
      </div>
    {open && (
        <div className="pt-1 pb-[16px]">
           {children}
        </div>   
    )}
      
    </div>
  );
};

export default AccordianMdx;
