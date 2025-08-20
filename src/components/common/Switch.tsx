'use client'
import React, { useState } from "react";
interface Props {
  defaultChecked?: boolean;
}
const Switch = ({ defaultChecked = true }: Props) => {
  const [checked, setChecked] = useState<boolean>(defaultChecked);

  return (
    <label className="inline-flex items-center cursor-pointer mx-[5px] ">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => {
          setChecked((prev) => !prev);
        }}
       
        className="peer sr-only"
      />
      <span
        className={`
          relative inline-block w-[45px] h-[25px] rounded-full border transition-colors duration-200
          ${
            checked ? "bg-white border-[#1e1e20]" : "bg-[#767676] border-[#ddd]"
          }
        `}
      >
        <span
          className={`
            absolute top-1/2 -translate-y-1/2 left-[4px] w-[18px] h-[18px] rounded-full shadow-sm transition-all duration-200
            ${checked ? "translate-x-[19px] bg-black" : "bg-white"}
          `}
        />
      </span>
    </label>
  );
};

export default Switch;
