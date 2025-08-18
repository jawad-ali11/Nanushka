"use client";
import React, { useState } from "react";
import rightArrow from "../assets/rightArrow.svg";
import Image from "next/image";
type Props = React.SelectHTMLAttributes<HTMLSelectElement> & {
  width?: string;
  border?: string;
  icon?: boolean;
  options: string[];
};
const SelectBox = ({ width, options, border, icon, ...rest }: Props) => {
  const [value, setValue] = useState<string>("Categories");

  return (
    <div className=" flex gap-6">
      <select
        {...rest}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className={` tracking-[0.6px] font-light text-[11px] ${border}  w-full appearance-none outline-none `}
      >
        {options.map((opt, ind) => (
          <option key={ind} value={opt.toLowerCase()}>
            {opt}
          </option>
        ))}
      </select>
      {icon && (
        <Image
          src={rightArrow}
          alt="icon"
          width={6}
          height={10}
          className={` rotate-90`}
        />
      )}
    </div>
  );
};

export default SelectBox;
