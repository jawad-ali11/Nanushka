"use client";
import React, { useState } from "react";
import rightArrow from "../../assets/rightArrow.svg";
import CountryList, { Country } from "country-list-with-dial-code-and-flag";
import Image from "next/image";

const CountrySelect = () => {
  const [selectedValue, setSelectedValue] = useState<string>("");
  const data = CountryList.getAll();
  console.log(selectedValue);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedValue(e.target.value);
  };
  return (
    <div className="group  flex gap-1">
      <select
        name="countryCode"
        value={selectedValue}
        onChange={handleChange}
        className="appearance-none text-[11px] outline-none w-[90px]   cursor-pointer group-hover:underline underline-offset-[3px]"
      >
        {data?.map((country, ind) => (
          <option
            key={ind}
            value={
              country.name +
              `(${country.currencyCode} ${country.currencySymbol})`
            }
          >
            {country.currencySymbol} &nbsp; | &nbsp; {country.name}
          </option>
        ))}
      </select>
      <Image
        src={rightArrow}
        alt="right arrow"
        width={5}
        height={10}
        className=""
      />
    </div>
  );
};

export default CountrySelect;
