"use client";
import Image from "next/image";
import rightArrow from "../../assets/rightArrow.svg";
import { PageData } from "@/src/types/contentful";
import cancell from "../../assets/cancell.svg";
import { useState } from "react";
import FeaturedModel from "./FeaturedModel";
import SelectColorModel from "../SelectColorModel";
import SelectSizeModel from "../SelectSizeModel";
import ProductTypeModel from "../ProductTypeModel";
import ViewFilterModel from "./ViewFilterModel";
import filter from "../../assets/filter.svg";
import FiltersSideBar from "./FiltersSideBar";
type Props = {
  pageData: PageData;
  gridView: number;
  setGridView: (view: number) => void;
};

const HeaderFilter = ({ pageData, gridView, setGridView }: Props) => {
  const color = (
    pageData?.fields?.color ? pageData.fields.color : "Color not specified"
  ) as string;

  const size = (
    pageData?.fields?.size ? pageData.fields.size : "Size not specified"
  ) as string;

  const productType = (
    pageData?.fields?.productType
      ? pageData.fields.productType
      : "Product Type not specified"
  ) as string;

  const title = (
    pageData?.fields?.title ? pageData.fields.title : "Title not specified"
  ) as string;

  // const featured = (
  //   pageData?.fields?.featured
  //     ? pageData.fields.featured
  //     : "Featured not specified"
  // ) as string;
  const [selected, setSelected] = useState<string>("Featured");
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [open, setIsOpen] = useState<boolean[]>([false, false, false, false]);
  const [isViewFilter, setIsViewFilter] = useState<boolean>(false);
  const [viewFilterValue, setViewFilterValue] = useState<string>("View: 2");
  const [filterSideBar, setFilterSideBar] = useState<boolean>(false);

  const handleToggle = (index: number) => {
    setIsOpen((prev) => prev.map((item, i) => (i === index ? !item : item)));
  };

  return (
    <div className="px-4 md:px-7 ">
      <div className="lg:border-t  pt-3  pb-4  flex items-center justify-center  md:justify-between    font-light  ">
        <div className="hidden md:flex  items-center  w-[520px]">
          <div
            onClick={() => handleToggle(0)}
            className="text-[#1e1e20] group w-[70px] text-[11px]  flex  cursor-pointer"
          >
            <p
              className={`${
                !open[0] ? " group-hover:underline underline-offset-2  " : ""
              }  pr-2 tracking-[0.6px]`}
            >
              {color}
            </p>
            {open[0] ? (
              <Image
                src={cancell}
                alt="cancell"
                width={9}
                height={9}
                className="mr-[0px]"
              />
            ) : (
              <Image
                src={rightArrow}
                alt="drop down arrow"
                width={5}
                height={10}
                className="rotate-90 ]"
              />
            )}
          </div>
          <div
            className="text-[#1e1e20] group w-[70px] text-[11px] flex cursor-pointer "
            onClick={() => handleToggle(1)}
          >
            <p
              className={`${
                !open[1] ? " group-hover:underline underline-offset-2  " : ""
              }  pr-2 tracking-[0.6px]`}
            >
              {size}
            </p>
            {open[1] ? (
              <Image
                src={cancell}
                alt="cancell"
                width={9}
                height={9}
                className="mr-[1px]"
              />
            ) : (
              <Image
                src={rightArrow}
                alt="drop down arrow"
                width={5}
                height={10}
                className="rotate-90 "
              />
            )}
          </div>
          <div
            className="text-[#1e1e20] group text-[11px] flex  cursor-pointer"
            onClick={() => handleToggle(2)}
          >
            <p
              className={`${
                !open[2] ? " group-hover:underline underline-offset-2 " : ""
              }  pr-2 tracking-[0.6px]`}
            >
              {productType}
            </p>
            {open[2] ? (
              <Image
                src={cancell}
                alt="cancell"
                width={9}
                height={9}
                className="mr-[1px]"
              />
            ) : (
              <Image
                src={rightArrow}
                alt="drop down arrow"
                width={5}
                height={10}
                className="rotate-90"
              />
            )}
          </div>
        </div>

        <div className=" md:w-[300px]">
          <p className="text-[#1e1e20] text-center tracking-[0.6px]">{title}</p>
        </div>

        <div className="hidden md:flex gap-12 w-[550px] justify-end ">
          <div className="text-[11px] flex gap-2 text-[#1e1e20]">
            <p>View:</p>
            <button
              onClick={() => setGridView(4)}
              className={` ${
                gridView === 4 ? "underline" : "no-underline"
              } underline-offset-2 cursor-pointer`}
            >
              4
            </button>
            <button
              onClick={() => setGridView(8)}
              className={` ${
                gridView === 8 ? "underline" : "no-underline"
              } underline-offset-2 cursor-pointer`}
            >
              8
            </button>
          </div>
          <div>
            <div
              className="text-[#1e1e20] cursor-pointer  group text-[11px] flex items-center  "
              onClick={() => handleToggle(3)}
            >
              <p className=" tracking-[0.352px] pr-2">{selected}</p>
              <Image
                src={rightArrow}
                alt="drop down arrow"
                width={5}
                height={10}
                className="rotate-90"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between md:hidden w-full pb-4">
        <div
          className="text-[#1e1e20] cursor-pointer  group text-[11px] flex  items-center "
          onClick={() => setFilterSideBar(!filterSideBar)}
        >
          <Image src={filter} alt="filter" width={12} height={9} />
          <p className="tracking-[0.352px] pl-2 font-light">Filter</p>
        </div>
        <div
          className="text-[#1e1e20] cursor-pointer  group text-[11px] flex items-center "
          onClick={() => setIsViewFilter(!isViewFilter)}
        >
          <p className=" tracking-[0.352px] font-light pr-2">
            {viewFilterValue}{" "}
          </p>
          <Image
            src={rightArrow}
            alt="drop down arrow"
            width={5}
            height={10}
            className="rotate-90"
          />
        </div>
      </div>

      {filterSideBar && (
        <FiltersSideBar
          openFiltersSideBar={filterSideBar}
          setOpenFiltersSideBar={setFilterSideBar}
          selectedFilters={selectedFilters}
          setSelectedFilters={setSelectedFilters}
        />
      )}
      {isViewFilter && (
        <ViewFilterModel
          selected={viewFilterValue}
          setSelected={setViewFilterValue}
          open={isViewFilter}
          setOpen={setIsViewFilter}
        />
      )}
      {open[3] && (
        <FeaturedModel
          selected={selected}
          setSelected={setSelected}
          open={open}
          setIsOpen={setIsOpen}
        />
      )}
      {open[0] && (
        <SelectColorModel
          selectedFilters={selectedFilters}
          setSelectedFilters={setSelectedFilters}
          open={open}
          setIsOpen={setIsOpen}
        />
      )}
      {open[1] && (
        <SelectSizeModel
          open={open}
          setIsOpen={setIsOpen}
          selectedFilters={selectedFilters}
          setSelectedFilters={setSelectedFilters}
        />
      )}
      {open[2] && (
        <ProductTypeModel
          open={open}
          setIsOpen={setIsOpen}
          selectedFilters={selectedFilters}
          setSelectedFilters={setSelectedFilters}
        />
      )}

      {selectedFilters.length > 0 && (
        <div className="md:flex gap-5 pt-2 pb-2 hidden">
          <div className="flex gap-2">
            {selectedFilters.map((val, i) => (
              <div
                key={i}
                className="flex gap-2 items-center group cursor-pointer"
              >
                <p className="text-[11px] group-hover:underline font-light text-[#1e1e20] tracking-[0.6px]">
                  {val}
                </p>
                <Image
                  src={cancell}
                  alt="cancell"
                  width={9}
                  height={9}
                  className="mr-[0px]"
                  onClick={() =>
                    setSelectedFilters(
                      selectedFilters.filter((item) => item !== val)
                    )
                  }
                />
              </div>
            ))}
          </div>
          <div>
            <p
              onClick={() => setSelectedFilters([])}
              className="font-light text-[11px] tracking-[0.6px] cursor-pointer hover:underline underline-offset-[3px]"
            >
              Remove All Filters
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeaderFilter;
