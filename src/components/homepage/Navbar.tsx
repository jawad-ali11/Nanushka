"use client";
import { NavbarTabs } from "@/src/types/contentful";
import React from "react";
import logo from "../../assets/logo.svg";
import searchIcon from '../../assets/searchIcon.svg'
import account from '../../assets/account.svg'
import cart from '../../assets/cart.svg'
import Image from "next/image";

interface Props {
  mainTabs: NavbarTabs[];
}
const Navbar = ({ mainTabs }: Props) => {
  //   console.log("in nav bar componet",mainTabs[0])
  return (
    <div className="bg-[#f1f0ec] hover:bg-white">
      <div className="max-w-[1408px] mx-auto flex justify-between  items-center px-1  py-[1px]">
        <div className="flex ">
          {mainTabs.map((tab) => {
            return (
              <p className="text-sm text-[#1e1e20] px-2 py-[25px] cursor-pointer hover:underline underline-offset-2">{tab.fields.mainTab}</p>
            );
          })}
        </div>
        <div className="p-2 -ml-[260px] cursor-pointer">
            <Image src={logo} alt="logo" width={150.9} height={60}/>
        </div>
        <div className="flex  gap-5 -mt-1 cursor-pointer">
        <Image src={searchIcon} alt="logo" width={12} height={10}/>
        <Image src={account} alt="logo" width={12} height={10}/>
        <Image src={cart} alt="logo" width={12} height={15}/>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
