"use client";
import { NavbarTabs, NavbarTabsEntry } from "@/src/types/contentful";
import React, { useEffect, useState } from "react";
import logo from "../../assets/logo.svg";
import searchIcon from "../../assets/searchIcon.svg";
import account from "../../assets/account.svg";
import cart from "../../assets/cart.svg";
import Image from "next/image";
import hamberger from "../../assets/hamberger.svg";
import MenuBar from "./MenuBar";
import Link from "next/link";

type Props = {
  mainTabs: NavbarTabs[];
};
const Navbar = ({ mainTabs }: Props) => {
  //   console.log("in nav bar componet",mainTabs[0])

  const [scrolled, setScrolled] = useState(false);
  const [openSideBar, setOpenSideBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 70);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div
      className={` lgPlus:hover:bg-white sticky top-0 duration-200 z-50 ${
        scrolled ? "bg-white" : "bg-transparent"
      }  `}
    >
      <div className="max-w-[1440px] mx-3 lgPlus:mx-4 flex justify-between  items-center  py-1.5 lgPlus:py-[1px]">
        <div className="lgPlus:flex gap-4 hidden ">
          {mainTabs
            .slice()
            .reverse()
            .map((tab, ind) => {
              return (
                <p
                  key={ind}
                  className="text-sm text-[#1e1e20]   py-[25px] cursor-pointer hover:underline underline-offset-2"
                >
                  {tab.fields.mainTab}
                </p>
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
         <Link href={'/'}> <Image src={logo} alt="logo" width={150.9} height={60} /></Link> 
        </div>
        <div className="flex  gap-5 -mt-1 lgPlus:pr-6 cursor-pointer">
          <Image
            src={searchIcon}
            alt="logo"
            width={12}
            height={10}
            className="hidden lgPlus:block"
          />
          <Link href={'/account/login'}>
            <Image src={account} alt="logo" width={12} height={10} />
          </Link>
          <Image src={cart} alt="logo" width={12} height={15} />
        </div>
      </div>

      {openSideBar && (
        <MenuBar setOpenSideBar={setOpenSideBar} data={mainTabs} />
      )}
    </div>
  );
};

export default Navbar;
