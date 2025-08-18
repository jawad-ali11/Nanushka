"use client";
import React, { useState } from "react";
import rightArrow from "../assets/rightArrow.svg";
import CountryList from "country-list-with-dial-code-and-flag";
import Image from "next/image";

const CountrySelect = () => {
  const [selectedValue, setSelectedValue] = useState<string>(" Monaco (EUR)");
  const data = CountryList.getAll();
  const [open, setOpen] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedValue(e.target.value);
  };
  return (
    <div className="">
      <div
        className="flex gap-2 group cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <p className="text-[10px] tracking-[0.6px] font-light group-hover:underline underline-offset-[3px]">
          {selectedValue}
        </p>
        <Image
          src={rightArrow}
          alt="right arrow"
          width={6}
          height={10}
          className={`${open ? "rotate-90" : ""}`}
        />
      </div>

      {open && (
        <div className="w-[120px] h-[150px] overflow-scroll     border">
          {data?.map((country, ind) => (
            <p
              key={ind}
              className="text-[11px] font-light "
              onClick={() => {
                setSelectedValue(country.name + ` (${country.currencyCode})`);
                setOpen(false);
              }}
            >
              {country.currencySymbol} &nbsp; | &nbsp; {country.name}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};

export default CountrySelect;
