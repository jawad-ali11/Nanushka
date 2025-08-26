import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import cancell from "../../assets/cancell.svg";
import { colors } from "@/src/constants/colors";
import Input from "../common/Input";
import { sizes } from "@/src/constants/sizes";
import { productType } from "@/src/constants/productType";
import rightArrow from "../../assets/rightArrow.svg";
import Button from "../common/Button";
import FeaturedModel from "./FeaturedModel";

type Props = {
  openFiltersSideBar: boolean;
  setOpenFiltersSideBar: (open: boolean) => void;
  selectedFilters: string[];
  setSelectedFilters: (value: string[]) => void;
};

const FiltersSideBar = ({
  openFiltersSideBar,
  setOpenFiltersSideBar,
  selectedFilters,
  setSelectedFilters,
}: Props) => {
  useEffect(() => {
    if (openFiltersSideBar) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const [selectedFeature, setSelectedFeature] = useState<string>("Featured");
  const [openFeatures, setOpenFeatures] = useState<boolean>(false);
  const handleSelect = (val: string) => {
    let newFilters: string[];
    const formatted = `Color: ${val}`;
    if (selectedFilters.includes(formatted)) {
      newFilters = selectedFilters.filter((item) => item !== formatted);
    } else {
      newFilters = [...selectedFilters, formatted];
    }
    setSelectedFilters(newFilters);
    setOpenFiltersSideBar(false);
  };

  if (!open || typeof window === "undefined" || !document.body) return null;

  return createPortal(
    <AnimatePresence>
      {openFiltersSideBar && (
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="fixed inset-0 h-screen w-screen bg-white z-[9999]"
        >
          <div className="sticky top-0 z-10 bg-white flex items-center justify-between px-4 pt-7">
            <h2 className="uppercase tracking-[0.6px] font-light">Filter</h2>
            <button
              className=" p-2 rounded-ful"
              onClick={() => setOpenFiltersSideBar(false)}
            >
              <Image
                src={cancell}
                alt="cancell"
                width={12}
                height={12}
                className="mr-[0px]"
              />
            </button>
          </div>
          <div className="pt-4 pl-4 pb-32 overflow-y-auto h-full">
            <p className="text-[12px] font-light pb-[5px] tracking-[0.6px]">
              Color
            </p>
            <div className="grid grid-cols-2   ">
              {colors.map((color, ind) => {
                const formatted = `Color: ${color.color}`;
                return (
                  <div key={ind} className="cursor-pointer">
                    <Input
                      type="checkbox"
                      padding="pt-2 "
                      checked={selectedFilters.includes(formatted)}
                      label={color.color}
                      style={{ background: color.value }}
                      tickColor={
                        color.value === "#ffffff " ? "text-black" : "text-white"
                      }
                      cursor="cursor-pointer"
                      onChange={() => handleSelect(color.color)}
                    />
                  </div>
                );
              })}
            </div>

            <p className="text-[12px] pt-5 font-light pb-[5px] tracking-[0.6px]">
              Size
            </p>

            <div className="grid grid-cols-2   bg-white ">
              {sizes.map((val, ind) => {
                const formatted = `Size: ${val}`;

                return (
                  <div key={ind} className="cursor-pointer">
                    <Input
                      type="checkbox"
                      tickColor="text-black"
                      checked={selectedFilters.includes(formatted)}
                      padding="pt-2 "
                      label={val}
                      cursor="cursor-pointer"
                      onChange={() => handleSelect(val)}
                    />
                  </div>
                );
              })}
            </div>

            <p className="text-[12px] pt-5 font-light pb-[5px] tracking-[0.6px]">
              Product Type
            </p>

            <div className="grid grid-cols-2  ">
              {productType.map((val, ind) => {
                const formatted = `Product type: ${val}`;
                return (
                  <div key={ind} className="cursor-pointer">
                    <Input
                      type="checkbox"
                      checked={selectedFilters.includes(formatted)}
                      padding="pt-2 "
                      label={val}
                      tickColor="text-black"
                      cursor="cursor-pointer"
                      onChange={() => handleSelect(val)}
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between pr-4 pt-7">
              <div>
                <p className="text-[12px] uppercase tracking-[0.6px] font-light">Sort</p>
              </div>
              <div className="text-[#1e1e20] cursor-pointer  group text-[11px] flex items-center  " 
              onClick={() => setOpenFeatures(!openFeatures)}
              >
                <p className="font-light tracking-[0.352px] pr-4">{selectedFeature}</p>
                <Image
                  src={rightArrow}
                  alt="drop down arrow"
                  width={5}
                  height={10}
                  className="rotate-90"
                />
              </div>
            </div>

             {openFeatures && (
        <FeaturedModel
          selected={selectedFeature}
          setSelected={setSelectedFeature}
          position="bottom-36"
          sideBarIsOpen={openFeatures}
          setSideBarIsOpen={setOpenFeatures}
        />
      )}

            <div className="flex pt-4">
                <Button
                text="Show Results"
                type="button"
                btnClassName="bg-[#1e1e20] w-[440px] py-[14px]  text-white text-[11px] tracking-[0.6px]"
                />
                <Button
                text="Reset"
                type="button"
                btnClassName=" py-[14px] w-[143px] font-light  text-black text-[11px] tracking-[0.6px]"
                />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default FiltersSideBar;
