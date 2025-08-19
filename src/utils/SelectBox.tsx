"use client";
import React, { useState } from "react";
type Props = React.SelectHTMLAttributes<HTMLSelectElement> & {
  width?: string;
  border?: string;
  icon?: boolean;
  quantity: number;
  onChangeQuantity?: (qty: number) => void;
};
const SelectBox = ({
  width,
  quantity,
  border,
  icon,
  onChangeQuantity,
  ...rest
}: Props) => {
  const defaultValue = icon ? 1 : "Categories";
  const [value, setValue] = useState<number | string>(defaultValue);

  const optionCount = quantity < 5 ? 5 : quantity + 5;

   const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newValue = icon ? Number(e.target.value) : e.target.value;
    setValue(newValue);
    if (icon && onChangeQuantity) {
      onChangeQuantity(newValue as number);
    }
  }
  return (
    <div>
      <select
        {...rest}
        value={value}
        // style={{'marginLeft' : '-6px'}}
       onChange={handleChange}
        className={` tracking-[0.6px] font-light text-[11px] ${border} ${
          width || "w-full"
        }  ${icon ? "appearance-auto " : "appearance-none"}   outline-none `}
      >
        {icon ? (
          <>
            {Array.from({ length: optionCount }, (_, i) => (
              <option key={i} value={i + 1}>
                Qty {i + 1}
              </option>
            ))}
          </>
        ) : (
          <>
            {["Categories", "Womenswear", "Menswear", "Both"]?.map((opt, i) => (
              <option key={i} value={opt.toLowerCase()}>
                {opt}
              </option>
            ))}
          </>
        )}
      </select>
    </div>
  );
};

export default SelectBox;
