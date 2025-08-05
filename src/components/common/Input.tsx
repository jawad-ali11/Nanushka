import React from "react";
import { RiErrorWarningFill } from "react-icons/ri";

type Props = {
  type?: string;
  placeholder?: string;
  required?: boolean;
  width?: string;
  btnText?: string;
  padding?: string;
  placeholderSize?: string;
  error?: string;
};
const Input = ({
  type = "text",
  placeholder,
  required,
  width,
  btnText,
  padding = "pb-1.5",
  placeholderSize = "placeholder:text-[11px]",
  error,
  ...rest
}: Props) => {
  return (
    <div>
      <div className={`border-b ${padding} ${width} flex justify-between`}>
        <input
          {...rest}
          required
          type={type}
          placeholder={placeholder}
          className={`${placeholderSize} w-full  outline-none text-xs text-[#1e1e20]`}
        />
        <button className="text-[11px] pr-1">{btnText}</button>
      </div>
      {error && (
       <div className="flex items-center pt-1 gap-[3px]">
        <RiErrorWarningFill className="size-[14.22px] text-red-500"/>
        <p className="text-xs text-[#1e1e20]">{error}</p>
       </div>
      )}
    </div>
  );
};

export default Input;
