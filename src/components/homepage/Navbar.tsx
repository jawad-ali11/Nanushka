"use client";
import React, { useEffect, useState } from "react";
import logo from "../../assets/logo.svg";
import searchIcon from "../../assets/searchIcon.svg";
import account from "../../assets/account.svg";
import cart from "../../assets/cart.svg";
import Image from "next/image";
import hamberger from "../../assets/hamberger.svg";
import MenuBar from "./MenuBar";
import Link from "next/link";
import NavBarHoverModel from "../common/NavBarHoverModel";
import { NavbarTabsEntry } from "@/src/types/contentful";

type Props = {
  mainTabs: NavbarTabsEntry[];
};
const Navbar = ({ mainTabs }: Props) => {
  const [hoveredValue, setHoveredValue] = useState<string | null>(null);
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const showModel = hoveredValue && isHovering;

  const [scrolled, setScrolled] = useState(false);
  const [openSideBar, setOpenSideBar] = useState(false);
  const [top, setTop] = useState<number | string>(25);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      setIsHovering(false);
      if(top === 25) {
        setTop(window.scrollY > 60 ? 0 : 25);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  });

  console.log("mainTabs", mainTabs);
  return (
    <div
      className={` lgPlus:hover:bg-white fixed ${top ===0 ? 'top-0' : "top-[25px]"} duration-200 w-full z-50  ${
        scrolled ? "bg-white" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-3 lgPlus:mx-4 flex justify-between  items-center  py-1.5 lgPlus:py-[1px]">
        <div className="lgPlus:flex gap-4 hidden  ">
          {mainTabs.map((tab, ind) => {
            return (
              <div
                key={ind}
                className="relative"
                onMouseEnter={() => {
                  if (
                    typeof tab.fields.mainTab === "string" &&
                    tab.fields.mainTab !== "New In"
                  ) {
                    setIsHovering(true);
                  }
                }}
                onMouseLeave={() => setIsHovering(false)}
              >
                {tab.fields.slug ? (
                  <Link href={"/collections/" + tab.fields.slug}>
                    <p
                      onMouseEnter={() =>
                        setHoveredValue(String(tab.fields.mainTab))
                      }
                      onClick={() => setIsHovering(false)}
                      className="text-sm text-[#1e1e20] font-light   py-[25px] cursor-pointer hover:underline underline-offset-2"
                    >
                      {typeof tab.fields.mainTab === "string"
                        ? tab.fields.mainTab
                        : ""}
                    </p>
                  </Link>
                ) : (
                  <p
                    onMouseEnter={() =>
                      setHoveredValue(String(tab.fields.mainTab))
                    }
                    onClick={() => setIsHovering(false)}
                    className="text-sm text-[#1e1e20] font-light   py-[25px] cursor-pointer hover:underline underline-offset-2"
                  >
                    {typeof tab.fields.mainTab === "string"
                      ? tab.fields.mainTab
                      : ""}
                  </p>
                )}
              </div>
            );
          })}
        </div>
        <div className="flex gap-4 lgPlus:hidden">
          <button onClick={() => setOpenSideBar(true)}>
            <Image
              src={hamberger}
              alt="hamberger.svg"
              width={20}
              height={20}
              className=""
            />
          </button>
          <Image
            src={searchIcon}
            alt="logo"
            width={12}
            height={10}
            className="cursor-pointer"
          />
        </div>
        <div className="p-2   lgPlus:-ml-[160px] cursor-pointer w-[129px] lgPlus:w-auto lgPlus:h-auto">
          <Link href={"/"}>
            <Image src={logo} alt="logo" width={150.9} height={60} />
          </Link>
        </div>
        <div className="flex  gap-6 -mt-1 lgPlus:pr-3 cursor-pointer">
          <Image
            src={searchIcon}
            alt="logo"
            width={12}
            height={10}
            className="hidden lgPlus:block"
          />
          <Link href={"/account/login"}>
            <Image src={account} alt="logo" width={12} height={10} />
          </Link>
          <Image src={cart} alt="logo" width={12} height={15} />
        </div>
      </div>

      {showModel && (
        <NavBarHoverModel
          hoveredTab={hoveredValue}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          //  setHoveredValue={setHoveredValue}
        />
      )}

      {openSideBar && (
        <MenuBar setOpenSideBar={setOpenSideBar} data={mainTabs} />
      )}
    </div>
  );
};

export default Navbar;
