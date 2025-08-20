"use client";
import React, { useEffect, useRef } from "react";
import Input from "./common/Input";
import { productType } from "../constants/productType";
type Props = {
  open: boolean[];
  setIsOpen: (value: boolean[]) => void;
  selectedFilters: string[];
  setSelectedFilters: (value: string[]) => void;
};
const ProductTypeModel = ({
  open,
  setIsOpen,
  selectedFilters,
  setSelectedFilters,
}: Props) => {
  const modalRef = useRef<HTMLDivElement>(null);

  const handleSelect = (val: string) => {
    let newFilters: string[];
    const formatted = `Product type: ${val}`;
    if (selectedFilters.includes(formatted)) {
      newFilters = selectedFilters.filter((item) => item !== formatted);
    } else {
      newFilters = [...selectedFilters, formatted];
    }
    setSelectedFilters(newFilters);

    const hideModel = [...open];
    hideModel[2] = false;
    setIsOpen(hideModel);
  };
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        const hideModel = [...open];
        hideModel[2] = false;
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
        className="grid grid-cols-5   bg-white  pl-7 pb-4 top-11  mt-2 absolute  "
      >
        {productType.map((val, ind) => {
          const formatted = `Product type: ${val}`;
          return (
            <div key={ind} className="cursor-pointer">
              <Input
                type="checkbox"
                checked={selectedFilters.includes(formatted)}
                padding="pt-0 "
                label={val}
                tickColor="text-black"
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

export default ProductTypeModel;
