"use client";
import React, { useEffect, useRef } from "react";
import Input from "./common/Input";
import { sizes } from "../constants/sizes";
type Props = {
  open: boolean[];
  setIsOpen: (value: boolean[]) => void;
  selectedFilters: string[];
  setSelectedFilters: (value: string[]) => void;
};
const SelectSizeModel = ({
  open,
  setIsOpen,
  selectedFilters,
  setSelectedFilters,
}: Props) => {
  const modalRef = useRef<HTMLDivElement>(null);

  const handleSelect = (val: string) => {
    let newFilters: string[];
    const formatted = `Size: ${val}`;
    if (selectedFilters.includes(formatted)) {
      newFilters = selectedFilters.filter((item) => item !== formatted);
    } else {
      newFilters = [...selectedFilters, formatted];
    }
    setSelectedFilters(newFilters);
    const hideModel = [...open];
    hideModel[1] = false;
    setIsOpen(hideModel);
  };
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        const hideModel = [...open];
        hideModel[1] = false;
        setIsOpen(hideModel);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open, setIsOpen]);
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute h-screen inset-0"></div>

      <div
        ref={modalRef}
        className="grid grid-cols-7   bg-white  pl-7 pb-4  mt-2 absolute top-11 "
      >
        {sizes.map((val, ind) => {
          const formatted = `Size: ${val}`;

          return (
            <div key={ind} className="cursor-pointer">
              <Input
                type="checkbox"
                tickColor="text-black"
                checked={selectedFilters.includes(formatted)}
                padding="pt-0 "
                label={val}
                cursor="cursor-pointer"
                onChange={() => handleSelect(val)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SelectSizeModel;
