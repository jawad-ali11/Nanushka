"use client";
import React, { useState } from "react";
type Props = {
  text: string;
  btnClassName: string;
  onClick?: () => Promise<void> | void;
  loadingEnabled?: boolean;
};
const Button = ({ text, btnClassName, onClick, loadingEnabled }: Props) => {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (loadingEnabled) {
      setLoading(true);
    }

    if (onClick) {
      setTimeout(() => {
        onClick();
        setLoading(false);
      }, 1500);
    } else {
      if (loadingEnabled) {
        setTimeout(() => setLoading(false), 1500);
      }
    }
  };
  return (
    <div>
      <button
        type="button"
        className={`${btnClassName} ${
          loading ? "bg-opacity-60" : ""
        } flex justify-center items-center`}
        onClick={handleClick}
        disabled={loadingEnabled && loading}
      >
        {loading ? (
          <svg
            aria-hidden="true"
            focusable="false"
            className="w-4 h-4 spinner"
            viewBox="0 0 66 66"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              className="path"
              fill="none"
              strokeWidth="6"
              stroke="white"
              strokeDasharray="150"
              strokeDashoffset="0"
              cx="33"
              cy="33"
              r="30"
            ></circle>
          </svg>
        ) : (
          text
        )}
      </button>
    </div>
  );
};

export default Button;
