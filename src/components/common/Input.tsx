"use client";
import React, { useState } from "react";
import { RiErrorWarningFill } from "react-icons/ri";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  type?: string;
  placeholder?: string;
  width?: string;
  btnText?: string;
  padding?: string;
  placeholderSize?: string;
  label?:string;
  error?: string;
  checked?:boolean;
  style?: React.CSSProperties;
  text?:string;
  cursor?:string;

};
const Input = ({
  type = "text",
  placeholder,
  width,
  btnText,
  padding = "pb-1.5",
  placeholderSize = "placeholder:text-[11px]",
  label,
  error,
  onChange,
  checked,
  style,
  text,
  cursor,
  ...rest
}: Props) => {
  const [date, setDate] = useState("");
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");

    // Auto-insert slashes
    if (value.length > 2 && value.length <= 4) {
      value = value.slice(0, 2) + "/" + value.slice(2);
    } else if (value.length > 4) {
      value =
        value.slice(0, 2) + "/" + value.slice(2, 4) + "/" + value.slice(4, 8);
    }

    setDate(value);
  };
  return (
    <div>
      {type !== "checkbox" && (
        <div className={`border-b ${padding} ${width}  flex justify-between`}>
          <input
            {...rest}
            required
            type={type === "date" ? "text" : type}
            value={type === "date" ? date : rest.value}
            placeholder={placeholder}
            onChange={type === "date" ? handleChange : onChange}
            className={`${placeholderSize}  placeholder:tracking-[0.352px] w-full   outline-none focus:outline-none focus:ring-0 text-xs text-[#1e1e20]`}
          />
          <button type="submit" className="text-[11px] pr-1">{btnText}</button>
        </div>
      )}
      {type === "checkbox" && (
        <div className={`flex justify-start gap-2 ${padding || 'pt-4 pb-5'}`}>
          <div className="relative">
            <input
              type="checkbox"
              checked={checked}
              onChange={onChange}
              style={style}
              className={` ${cursor}
      peer
      appearance-none
      h-4 w-4
      border-[0.5px] border-black  
    `}
            />
            {/* Tick mark */}
            <svg
              className={`pointer-events-none absolute  ${text}   top-[2px]   text-black hidden peer-checked:block`}
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              viewBox="0 0 26 20"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <label className={`${cursor} text-[11px]  text-[#1e1e20] tracking-[0.6px] font-light w-[390px]`}>
            {label}
          </label>
        </div>
      )}

      {error && (
        <div className="flex items-center pt-1 gap-[3px]">
          <RiErrorWarningFill className="size-[14.22px] text-red-500" />
          <p className="text-xs text-[#1e1e20]">{error}</p>
        </div>
      )}
    </div>
  );
};

export default Input;
