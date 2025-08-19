"use client";
import React, { useEffect, useState } from "react";
import logo from "../../assets/logo.svg";
import searchIcon from "../../assets/searchIcon.svg";
import account from "../../assets/account.svg";
import cart from "../../assets/cart.svg";
import Image from "next/image";
import hamberger from "../../assets/hamberger.svg";
import MenuBar from "../homepage/MenuBar";
import Link from "next/link";
import NavBarHoverModel from "../NavBarHoverModel";
import { NavbarTabsEntry } from "@/src/types/contentful";
import CartSideBar from "./CartSideBar";
import { useAppDispatch, useAppSelector } from "@/src/store/store";
import { toggleCart } from "@/src/store/slices/cartSlice";

type Props = {
  mainTabs: NavbarTabsEntry[];
};
const Navbar = ({ mainTabs }: Props) => {
  const [hoveredValue, setHoveredValue] = useState<string | null>(null);
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const showModel = hoveredValue && isHovering;

  const [scrolled, setScrolled] = useState(false);
  const [openSideBar, setOpenSideBar] = useState(false);
  const [top, setTop] = useState<string>("");

  const dispatch = useAppDispatch();
  const isCartOpen = useAppSelector((state) => state.cart.isOpen);
  const items = useAppSelector((state) => state.cart.items);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 70);
      setIsHovering(false);

      setTop(window.scrollY > 20 ? "top-0" : "top-[25px]");
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={` lgPlus:hover:bg-white fixed w-[-webkit-fill-available]  ${top} duration-200  z-50  ${
        scrolled ? " bg-white" : "bg-transparent"
      }`}
    >
      <div className=" mx-3 lgPlus:ml-[22px] lgPlus:mr-[18px] flex justify-between  items-center    lgPlus:pt-[1px] lgPlus:pb-[4px]">
        <div className="lgPlus:flex gap-4  hidden  ">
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
                      onMouseEnter={() => {
                        setHoveredValue(String(tab.fields.mainTab));
                      }}
                      onClick={() => setIsHovering(false)}
                      className="text-sm  text-[#1e1e20] font-light   py-[25px] cursor-pointer hover:underline underline-offset-2"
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
        <div className="p-2   lgPlus:-ml-[160px] cursor-pointer w-[129px] lgPlus:w-auto  ">
          <Link href={"/"}>
            <Image
              src={logo}
              alt="logo"
              width={150.99}
              height={6}
              className="h-[26.36px]"
            />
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
          <button onClick={() => dispatch(toggleCart())}>
            <Image src={cart} alt="logo" width={12} height={15} />
            {items.length > 0 && (
              <p className="absolute top-[26px] right-[17.4px] px-[5.18px] py-[0.75] rounded-full bg-[#1e1e20] text-white text-[9px] text-center">
                {items.length}
              </p>
            )}
          </button>
        </div>
      </div>

      {showModel && (
        <NavBarHoverModel
          hoveredTab={hoveredValue}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          setHoveredValue={setHoveredValue}
        />
      )}

      {openSideBar && (
        <MenuBar setOpenSideBar={setOpenSideBar} data={mainTabs} />
      )}
      {isCartOpen && <CartSideBar />}
    </div>
  );
};

export default Navbar;
