"use client";
import React, { useEffect, useState } from "react";
import rightArrow from '../../assets/rightArrow.svg'
import Image from "next/image";
const CountrySelect = () => {
  const [value, setValue] = useState("");
  const [options, setOptions] = useState<{ label: string; value: string }[]>(
    []
  );

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const res = await fetch(
          "https://valid.layercode.workers.dev/list/countries?format=select&flags=true&value=code"
        );
        const data = await res.json();
        // The API returns data in the format: { countries: [{ label, value, ... }], ... }
        setOptions(data.countries); // array of countries with label & value
      } catch (err) {
        console.error("Failed to fetch options", err);
      }
    };

    fetchOptions();
  }, []);

 
  return (
    <div className="flex cursor-pointer">
    <select
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className={` text-[#1e1e20] w-[55px]
       text-[11px] hover:underline underline-offset-2 appearance-none outline-none`}
    >
      {options.map((item, index) => (
        <option key={index} value={item.value}>
          {item.label}
        </option>
      ))}
    </select>
    <Image
    src={rightArrow}
    alt="right arrow"
    width={6}
    height={10}
    />
    </div>
  );
};

export default CountrySelect;
