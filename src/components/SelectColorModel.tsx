import React, { useEffect, useRef } from "react";
import { colors } from "../constants/colors";
import Input from "./common/Input";

type Props = {
  open: boolean[];
  setIsOpen: (value: boolean[]) => void;
  selectedFilters: string[];
  setSelectedFilters: (value: string[]) => void;
};
const SelectColorModel = ({
  open,
  setIsOpen,
  selectedFilters,
  setSelectedFilters,
}: Props) => {
  const modalRef = useRef<HTMLDivElement>(null);

  const handleSelect = (val: string) => {
    let newFilters: string[];
    const formatted = `Color: ${val}`;
    if (selectedFilters.includes(formatted)) {
      newFilters = selectedFilters.filter((item) => item !== formatted);
    } else {
      newFilters = [...selectedFilters, formatted];
    }
    setSelectedFilters(newFilters);

    const hideModel = [...open];
    hideModel[0] = false;
    setIsOpen(hideModel);
  };
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        const hideModel = [...open];
        hideModel[0] = false;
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
        className="grid grid-cols-3  top-11  bg-white  pl-7 pb-4 w-screen mt-2 absolute  "
      >
        {colors.map((color, ind) => {
          const formatted = `Color: ${color.color}`;
          return (
            <div key={ind} className="cursor-pointer">
              <Input
                type="checkbox"
                padding="pt-0 "
                checked={selectedFilters.includes(formatted)}
                label={color.color}
                style={{ background: color.value }}
                tickColor={color.value === "#ffffff " ? "text-black" : "text-white"}
                cursor="cursor-pointer"
                onChange={() => handleSelect(color.color)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SelectColorModel;
