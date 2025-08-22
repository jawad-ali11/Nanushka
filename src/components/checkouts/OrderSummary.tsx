"use client";
import Image from "next/image";
import React, { useLayoutEffect, useState } from "react";
import Input from "../common/Input";
import Button from "../common/Button";
import { IoMdInformationCircleOutline } from "react-icons/io";
import LogoBar from "./LogoBar";
import CartAllPoducts from "./CartAllPoducts";

interface Product {
  productImage?: {
    fields?: {
      file?: { url?: string };
    };
  };
  productTitle: string;
  productPrice: string | number;
  productDesc: string;
  Quantity: number;
}
const OrderSummary = () => {
  const [cartItems, setCartItems] = useState<Product[]>([]);

  useLayoutEffect(() => {
    const storedItems = localStorage.getItem("cartItems");
    if (storedItems) {
      setCartItems(JSON.parse(storedItems));
    }
  }, []);
  const [discountCode, setDiscountCode] = useState("");

  let subtotal: number = 0;
  let totalItemsCount: number = 0;
  cartItems.forEach((itm) => {
    const price =
      itm.Quantity * Number(String(itm.productPrice).replace(/[^0-9.]/g, ""));
    totalItemsCount += itm.Quantity;
    subtotal += price;
  });
  return (
    <div>
      <div className="hidden mdPlus:block">
        <LogoBar />
      </div>

      <div className="hidden mdPlus:block">
        <CartAllPoducts />
      </div>

      <div className="pt-[22px]  grid grid-cols-[1fr_auto] gap-3 sm:flex sm:justify-between">
        <Input
          type={"text"}
          width="mdPlus:w-[334.92] sm:w-[467px] "
          placeholder="Discount code or gift card"
          border="border border-[#dedede]"
          padding={"py-[14.5px] pl-[10px]"}
          placeholderSize={"placeholder:text-[13px] placeholder:text-[#767676]"}
          focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
          onChange={(e) => setDiscountCode(e.target.value)}
          value={discountCode}
        />
        <Button
          text="Apply"
          btnClassName={`${
            discountCode
              ? "bg-[#1e1e20] transition duration-300 text-white"
              : "bg-[#f0f0f0] text-[#7c7c7c] transition duration-300 "
          }  border border-[#d9d9d9]  py-[12.75px] px-[12px] text-[13px] `}
        />
      </div>

      <div className="text-[13px] flex justify-between pt-5">
        <div className="flex  gap-1">
          <p> Subtotal</p>
          {cartItems.length > 1 && (
            <p className="flex items-center gap-1">
              <span className=" w-[2px] h-[2px] inline-flex items-center rounded-full bg-black"></span>
              <span>{totalItemsCount} items</span>
            </p>
          )}
        </div>
        <p>${subtotal}.00</p>
      </div>

      <div className="text-[19px] font-bold flex justify-between pt-7">
        <p>Total</p>
        <p>
          <span className="text-[11px] font-normal text-[#0000008F] pr-1">
            XCD
          </span>
          ${subtotal}.00
        </p>
      </div>

      <div className=" mt-5 gap-[10px] hidden mdPlus:flex  py-4 px-[14px] bg-[#f5f5f5] border border-[#dedede]">
        <div className="mt-[3px]">
          {" "}
          <IoMdInformationCircleOutline className="text-[#1c1c1c]" />{" "}
        </div>
        <p className="text-[13px] text-[#1C1C1C]">
          The total amount you pay includes all applicable customs duties &
          taxes. We guarantee no additional charges on delivery.
        </p>
      </div>
    </div>
  );
};

export default OrderSummary;
