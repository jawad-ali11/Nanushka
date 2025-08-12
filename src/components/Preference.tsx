"use client";
import React, { useState } from "react";
import { HiPlusSm } from "react-icons/hi";
import { HiMinusSm } from "react-icons/hi";
import Switch from "./common/Switch";
import { div } from "framer-motion/client";
interface Props {
  title: string;
  desc?: string;
}
const Preference = ({ title, desc }: Props) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div
      tabIndex={0}
      className={`${!isOpen ? "py-[8.75px]" : "pt-[8.75px] "} ${
        title === "Strictly Necessary Cookies" ? "border" : ""
      } border-l border-r border-t  focus:border focus:border-[#1e1e20] border-[#d8d8d8] rounded-[2px]  pt-[8.75px]  cursor-pointer`}
    >
      <div className="flex items-center" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? (
          <HiMinusSm className="size-[20px] mx-[5px]" />
        ) : (
          <HiPlusSm className="size-[20px] mx-[5px]" />
        )}
        <h4 className="text-xs uppercase  text-[#1e1e20] flex-1 mx-[5px] w-[90%]  font-semibold">
          {title}
        </h4>

        {title !== "Strictly Necessary Cookies" ? (
           <div onClick={(e) => e.stopPropagation()} onMouseDown={(e)=> e.preventDefault()}><Switch defaultChecked={true} /> </div>
        ) : (
          <p className="mx-[5px] text-[11px] text-[#1e1e20]">Always Active</p>
        )}
      </div>
      {isOpen && (
        <div className="bg-[#f9f9f9] mt-[10px] pt-[10px] pb-5 px-5">
          <p className="text-[#1e1e20] text-[11px] ">{desc}</p>
        </div>
      )}
    </div>
  );
};

export default Preference;
