"use client";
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
  label?: string;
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
  label,
  ...rest
}: Props) => {
  return (
    <div>
      {type !== "checkbox" && (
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
      )}
      {type === "checkbox" && (
        <div className="flex justify-start gap-2 pt-4 pb-5">
          <div className="relative">
            <input
              type="checkbox"
              className={`
      peer
      appearance-none
      h-4 w-4
      border border-black
    `}
            />
            {/* Tick mark */}
            <svg
              className="pointer-events-none absolute    top-[2px]   text-black hidden peer-checked:block"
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

          <label className={`text-[11px] text-[#1e1e20] w-[390px]`}>
            *By clicking on 'Create', I consent to use of my data to receive by
            email, Nanushka news and offers and to the use of web tags to
            measure my interaction with these communications. I can withdraw my
            consent at any time by using the unsubscribe mechanism present in
            each newsletter sent. For more information on the processing of your
            data and your rights, you can consult our Privacy and Cookies
            Notice.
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
