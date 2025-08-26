"use client";
import { useEffect, useRef } from "react";
import Input from "../common/Input";

type Props = {
  open?: boolean[];
  setIsOpen?: (value: boolean[]) => void;
  selected: string;
  setSelected: (value: string) => void;
  position?: string;
  sideBarIsOpen?: boolean;
  setSideBarIsOpen?: (value: boolean) => void;
};

const FeaturedModel = ({ open, setIsOpen, selected, setSelected, position, sideBarIsOpen, setSideBarIsOpen }: Props) => {
  const options = [
    "Featured",
    "Best selling",
    "A-Z",
    "Price, low > high",
    "Price, high > low",
    "Date, old to new",
    "Date, new to old",
  ];
  const modalRef = useRef<HTMLDivElement>(null);

  const handleSelect = (option: string) => {
    setSelected(option === selected ? "" : option);
    const hideModel = [...(open ?? [])];
    if(sideBarIsOpen){
      setSideBarIsOpen && setSideBarIsOpen(false);
    }
    hideModel[3] = false;
    if (setIsOpen) setIsOpen(hideModel);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        const hideModel = [...(open ?? [])];
        hideModel[3] = false;
        if (setIsOpen) setIsOpen(hideModel);
        if (setSideBarIsOpen) setSideBarIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open, setIsOpen]);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      <div className="absolute h-screen inset-0"></div>

      <div
        ref={modalRef}
        className={`absolute bg-white  px-5 pb-7 w-[155px]  ${position || 'right-0 top-24'}  font-ligh text-[#1e1e20] tracking-[0.6px]`}
      >
        <h2 className="text-[13px] ">Sort</h2>

        {options.map((option) => (
          <Input
            key={option}
            type="checkbox"
            padding="pt-2"
            label={option}
            tickColor="text-black"
            checked={selected === option}
            onChange={() => handleSelect(option)}
          />
        ))}
      </div>
    </div>
  );
};

export default FeaturedModel;
