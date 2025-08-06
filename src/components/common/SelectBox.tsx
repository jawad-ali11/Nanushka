'use client'
import React, { useState } from "react";
type Props = {
  width?:string;
}
const SelectBox = ({width}:Props) => {
  const [value, setValue] = useState<string>("Categories");

  return (
 
      <select
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className={`${value==="Categories" ? "text-gray-400" : "text-[#1e1e20]"} text-[11px] border-b pb-1.5 ${width} appearance-none outline-none `}
      >
        <option value=""  hidden disabled>
          Categories
        </option>
        <option value="womenswear">Womenswear</option>
        <option value="menswear">Menswear</option>
        <option value="both">Both</option>
      </select>

  );
};

export default SelectBox;
