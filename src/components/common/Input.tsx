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
  label?: string;
  error?: string;
  style?: React.CSSProperties;
  cursor?: string;
  border?: string;
  defaultChecked?: boolean;
  labelClassName?: string;
  tickColor?: string;
  isErrorIcon?: boolean;
  focus?: string;
  isRedBorder?: boolean;
};
const Input = ({
  type = "text",
  placeholder,
  width,
  border,
  btnText,
  isRedBorder = true,
  padding,
  placeholderSize = "placeholder:text-[11px]",
  label,
  error,
  isErrorIcon = true,
  onChange,
  checked,
  defaultChecked,
  style,
  cursor,
  labelClassName,
  tickColor,
  focus,
  ...rest
}: Props) => {
  const [date, setDate] = useState("");
  const [ischecked, setIsChecked] = useState<boolean>(true);
  const handleCustomDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");

    if (value.length > 2 && value.length <= 4) {
      value = value.slice(0, 2) + "/" + value.slice(2);
    } else if (value.length > 4) {
      value =
        value.slice(0, 2) + "/" + value.slice(2, 4) + "/" + value.slice(4, 8);
    }

    setDate(value);
  };
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length === 0) {
      setDate("");
      return;
    }

    if (value.length >= 2) {
      let month = parseInt(value.slice(0, 2), 10);
      if (month > 12) month = 12;
      value = month.toString().padStart(2, "0") + value.slice(2);
    }

    if (value.length > 2) {
      value = value.slice(0, 2) + "/" + value.slice(2, 6);
    }

    setDate(value);
  };

  return (
    <div>
      {type !== "checkbox" && (
        <div
          tabIndex={0}
          className={` ${
            error && isRedBorder
              ? " border-[#CE3764] bg-white border-2   "
              : border || "border-b"
          } 
           ${padding} ${width} 
           ${!error ? focus || "" : ""} 
      flex justify-between`}
        >
          <input
            {...rest}
            type={type === "expiry" || type === "date" ? "text" : type}
            value={type === "expiry" || type === "date" ? date : rest.value}
            placeholder={placeholder}
            onChange={
              type === "expiry"
                ? handleExpiryChange
                : type === "date"
                ? handleCustomDateChange
                : onChange
            }
            className={`${placeholderSize}  placeholder:tracking-[0.352px] w-full   outline-none focus:outline-none focus:ring-0 text-xs text-[#1e1e20]`}
          />
          <button type="submit" className="text-[11px] pr-1">
            {btnText}
          </button>
        </div>
      )}
      {type === "checkbox" && (
        <div className={`flex justify-start gap-2 ${padding}`}>
          <div className="relative">
            <input
              type="checkbox"
              checked={checked !== undefined ? checked : ischecked}
              onChange={(e) => {
                if (onChange) {
                  onChange(e); // let parent handle it
                } else {
                  setIsChecked(!ischecked); // internal fallback
                }
              }}
              style={style}
              className={` ${cursor}  ${
                defaultChecked ? "bg-black rounded-sm" : "bg-white rounded-sm"
              }
      peer
      appearance-none
      h-4 w-4
      border-[0.5px] border-black   
    `}
            />
            {/* Tick mark */}
            <svg
              className={`pointer-events-none absolute  ${
                tickColor || "text-white"
              }   top-[2px]    hidden peer-checked:block`}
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

          <label
            className={`${cursor} ${
              labelClassName ||
              "text-[11px] w-[390px] tracking-[0.6px] font-light"
            }  text-[#1e1e20]   `}
            onClick={() => setIsChecked(!ischecked)}
          >
            {label}
          </label>
        </div>
      )}

      {error && (
        <div className="flex items-center pt-1 gap-[3px]">
          <RiErrorWarningFill
            className={`${
              isErrorIcon ? "block" : "hidden"
            } size-[14.22px] text-red-500`}
          />
          <p
            className={`${
              isErrorIcon
                ? "text-xs text-[#1e1e20]"
                : "text-[13px] text-[#CE3764]"
            }`}
          >
            {error}
          </p>
        </div>
      )}
    </div>
  );
};

export default Input;
