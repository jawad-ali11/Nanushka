"use client";
import React, { useState } from "react";
import dropDown from "../../assets/dropDown.svg";
import dropUp from "../../assets/dropup.svg";
import Image from "next/image";
import OrderSummary from "./OrderSummary";

const PriceBar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const handleClick = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div>
      <div className="border-t border-b py-[14.5px]   border-[#dedede] bg-[#f0f0f0]">
        <div className=" flex justify-center">
          <div className="flex  w-full sm:w-[580px] justify-between items-center px-5">
            <div className="flex " onClick={handleClick}>
              <p className="text-[13px] mr-[9px]  text-[#1e1e20] ">
                Order summary
              </p>
              <Image
                src={isOpen ? dropUp : dropDown}
                width={9.28}
                height={9.28}
                alt="dropdown icon"
                className="mt-[3px]"
              />
            </div>
            <div>
              <p className="text-base sm:text-[19px] font-bold">$2,924.00</p>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="flex justify-center border-[#dedede] border-b pb-3">
        <div className="w-[580px] px-5 pt-4">
        <OrderSummary/>
        </div>
        </div>
      )}
    </div>
  );
};

export default PriceBar;
