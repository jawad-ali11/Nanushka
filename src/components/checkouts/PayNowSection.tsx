"use client";
import React, { useState } from "react";
import Button from "../common/Button";
import { IoMdInformationCircleOutline } from "react-icons/io";
import Image from "next/image";
import dropDown from "../../assets/dropDown.svg";
import dropup from "../../assets/dropup.svg";
import CartAllPoducts from "./CartAllPoducts";
import OrderSummary from "./OrderSummary";

const PayNowSection = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const handleClick = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div>
      <p className="text-[13px] pt-6 pb-[42px]">
        By clicking below and placing your order, you agree (i) to make your
        purchase from Global-e as merchant of record for this transaction,
        subject to Global-e's{" "}
        <span className="underline"> Terms & Conditions</span>; (ii) that your
        information will be handled by Global-e in accordance with the Global-e{" "}
        <span className="underline"> Privacy Policy </span>; and (iii) that your
        information (excluding the payment details) will be shared between
        Global-e and Nanushka.
      </p>

      <div className=" flex justify-center mdPlus:hidden">
        <div className="w-full sm:w-[580px] pb-7">
          <div className="flex  justify-between  items-center ">
            <div>
              <p className="sm:text-[19px] text-base font-bold uppercase">
                {" "}
                Order summary
              </p>
            </div>
            <div className="flex " onClick={handleClick}>
              <p className="text-[13px] mr-[9px]  text-[#1e1e20] ">
                {isOpen ? "Hide" : "Show"}
              </p>
              <Image
                src={isOpen ? dropup : dropDown}
                width={9.28}
                height={9.28}
                alt="dropdown icon"
              />
            </div>
          </div>
          {isOpen && (
            <div className="pt-6">
              <CartAllPoducts />
            </div>
          )}
          <OrderSummary />
        </div>
      </div>

      <Button
        text="Pay now"
        type="submit"
        btnClassName="bg-[#1e1e20]  text-white text-[13px] w-full py-[9px]"
      />

      <p className="text-[13px] hidden mdPlus:block text-[#0000008F] pt-3 border-b pb-[43px] border-b-[#dedede] ">
        Your info will be saved to a Shop account. By continuing, you agree to
        Shop’s{" "}
        <span className="cursor-pointer hover:text-[#1e1e20] underline">
          Terms of Service
        </span>{" "}
        and acknowledge the{" "}
        <span className="cursor-pointer hover:text-[#1e1e20] underline">
          {" "}
          Privacy Policy{" "}
        </span>
        .
      </p>

      <div className="border-b pt-5 pb-4 sm:pb-10">
        <div className="  gap-[10px] flex mdPlus:hidden  py-4 px-[14px] bg-[#f5f5f5] border border-[#dedede]">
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

      <div className="flex flex-wrap pt-[15px] justify-center text-[13px] gap-3">
        <p className="underline cursor-pointer">Refund policy</p>
        <p className="underline cursor-pointer">Shipping</p>
        <p className="underline cursor-pointer"> Privacy policy</p>
        <p className="underline cursor-pointer">Terms of service</p>
        <p className="underline cursor-pointer">Contact</p>
      </div>
    </div>
  );
};

export default PayNowSection;
