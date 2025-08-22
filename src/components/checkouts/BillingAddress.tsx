"use client";
import React, { useState } from "react";
import Delivery from "./Delivery";

const BillingAddress = () => {
  const [selected, setSelected] = useState<string>("sameAddress");

  return (
    <div className="pt-9">
      <h1 className="text-[19px] uppercase font-bold text-black pb-[10px]">Billing address</h1>

      <div
        className={` ${
          selected === "sameAddress"
            ? "border-[#1e1e20] bg-[#f6f6f7] "
            : "border-[#dedede] bg-white"
        } border gap-3  flex  py-[12px] px-[13px]`}
        onClick={() => setSelected('sameAddress')}
      >
        <label className="relative flex items-center cursor-pointer">
          <input
            type="radio"
            name="address"
            checked={selected === "sameAddress"}
            onChange={() => setSelected("sameAddress")}
            className={`
               appearance-none
               peer
               w-[18px] h-[18px]
               border border-[#dedede]
               rounded-full
               bg-white
               transition-colors duration-200
               checked:border-black checked:border-[5px]
             `}
          />
          {/* Inner dot */}
          <span
            className={`
               absolute left-1/2 top-1/2
               -translate-x-1/2 -translate-y-1/2
               w-[2px] h-[2px]
               rounded-full
               bg-white
               scale-0
               peer-checked:scale-100
               transition-transform duration-200
             `}
          />
        </label>

        <p className="text-[13px]">Same as shipping address</p>
      </div>

        <div
        className={` ${
          selected === "differentAddress"
            ? "border-[#1e1e20] bg-[#f6f6f7] "
            : "border-[#dedede] bg-white"
        } border gap-3  flex  py-[12px] px-[13px]`}
        onClick={() => setSelected('differentAddress')}
      >
        <label className="relative flex items-center cursor-pointer">
          <input
            type="radio"
            name="address"
            checked={selected === "differentAddress"}
            onChange={() => setSelected("differentAddress")}
            className={`
               appearance-none
               peer
               w-[18px] h-[18px]
               border border-[#dedede]
               rounded-full
               bg-white
               transition-colors duration-200
               checked:border-black checked:border-[5px]
             `}
          />
          {/* Inner dot */}
          <span
            className={`
               absolute left-1/2 top-1/2
               -translate-x-1/2 -translate-y-1/2
               w-[2px] h-[2px]
               rounded-full
               bg-white
               scale-0
               peer-checked:scale-100
               transition-transform duration-200
             `}
          />
        </label>

        <p className="text-[13px]">Use a different billing address</p>
      </div>

      {selected === 'differentAddress' && (
        <div className="bg-[#f4f4f4] border border-[#dedede] px-[13px] pt-3 pb-3">
            <Delivery prefix="billing"/>
        </div>
      )}
    </div>
  );
};

export default BillingAddress;
