"use client";
import { useEffect, useRef } from "react";
import Input from "../common/Input";

type Props = {
  open: boolean;
  setOpen: (value: boolean) => void;
  selected: string;
  setSelected: (value: string) => void;
};

const ViewFilterModel = ({ selected, setSelected, open, setOpen }: Props) => {
  const options = ["View: 1", "View: 2", "View: 3"];
  const modalRef = useRef<HTMLDivElement>(null);

  const handleSelect = (option: string) => {
    setSelected(option === selected ? "" : option);
    setOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open, setOpen]);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      <div className="absolute h-screen inset-0"></div>

      <div
        ref={modalRef}
        className="absolute bg-white  px-5 pb-7 w-[155px] right-0 top-24 font-ligh text-[#1e1e20] tracking-[0.6px]"
      >
        <h2 className="text-[12px] uppercase">View Options</h2>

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

export default ViewFilterModel;
