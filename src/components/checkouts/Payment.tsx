"use client";
import React, { useState } from "react";
import visa from "../../assets/visa.svg";
import jcb from "../../assets/jcb.svg";
import mastercard from "../../assets/mastercard.svg";
import amex from "../../assets/amex.svg";
import moreoptions from "../../assets/moreoptions.svg";
import paypal from '../../assets/paypal.svg'
import Image from "next/image";
import PaymentMoreModal from "./PaymentMoreModal";
import PaymentCardModal from "./PaymentCardModal";

const Payment = () => {
  const src = [visa, mastercard, amex, jcb];
  const [selected, setSelected] = useState<string>("card");
  const [additionalCards, setadditionalCards] = useState<boolean>(false);
  return (
    <div className="pt-[26px]">
      <h1 className="text-[19px] uppercase font-bold text-black">Payment</h1>
      <p className="text-[13px] text-[#0000008F] pb-[10px]">
        All transactions are secure and encrypted.
      </p>

      <div
        className={`border ${
          selected === "card"
            ? "border-[#1e1e20] bg-[#f6f6f7] "
            : "border-[#dedede] bg-white"
        } flex    py-[12px] px-[13px]`}
      >
        <div
          className="flex gap-3 cursor-pointer w-[285px]"
          onClick={() => setSelected("card")}
        >
          <label className="relative flex items-center cursor-pointer">
            <input
              type="radio"
              name="payment"
              checked={selected === "card"}
              onChange={() => setSelected("card")}
              className={`
      appearance-none
      peer
      w-[18px] h-[18px]
      border border-[#dedede]
      rounded-full
      bg-white
      transition-colors duration-200
      checked:border-black checked:border-[5px]
    `}
            />
            {/* Inner dot */}
            <span
              className={`
      absolute left-1/2 top-1/2
      -translate-x-1/2 -translate-y-1/2
      w-[2px] h-[2px]
      rounded-full
      bg-white
      scale-0
      peer-checked:scale-100
      transition-transform duration-200
    `}
            />
          </label>

          <p className="text-[13px]">Credit or Debit Card</p>
        </div>
        <div className="flex gap-[5px] relative">
          {src.map((val, i) => (
            <Image key={i} src={val} width={35.28} height={22.28} alt="cards" />
          ))}
          <div
            onMouseEnter={() => setadditionalCards(true)}
            onMouseLeave={() => setadditionalCards(false)}
            className="text-[11px] cursor-pointer text-[#1e1e20] border px-[11.14px] rounded-sm font-bold"
          >
            +2
          </div>
          {additionalCards && (
            <div
              className="bg-[#1e1e20] gap-1 -right-6 -top-[48px] absolute flex px-3 py-[10px] 
                  before:content-[''] before:absolute before:left-1/2 before:top-full
                  before:-translate-x-1/2 before:w-0 before:h-0
                  before:border-l-[4px] before:border-r-[4px]
                  before:border-t-[4px] before:border-l-transparent before:border-r-transparent
                  before:border-t-[#1e1e20]"
            >
              <Image src={visa} width={30} height={16} alt="cards" />
              <Image src={jcb} width={30} height={16} alt="cards" />
            </div>
          )}
        </div>
      </div>

      {selected === "card" && <PaymentCardModal />}

      <div
        className={` ${
          selected === "more"
            ? "border-[#1e1e20] bg-[#f6f6f7] "
            : "border-[#dedede] bg-white"
        } border  flex  py-[12px] px-[13px]`}
      >
        <div
          className="flex  gap-3 cursor-pointer w-[445px]"
          onClick={() => setSelected("more")}
        >
          <label className="relative flex items-center cursor-pointer">
            <input
              type="radio"
              name="payment"
              checked={selected === "more"}
              onChange={() => setSelected("more")}
              className={`
      appearance-none
      peer
      w-[18px] h-[18px]
      border border-[#dedede]
      rounded-full
      bg-white
      transition-colors duration-200
      checked:border-black checked:border-[5px]
    `}
            />
            {/* Inner dot */}
            <span
              className={`
      absolute left-1/2 top-1/2
      -translate-x-1/2 -translate-y-1/2
      w-[2px] h-[2px]
      rounded-full
      bg-white
      scale-0
      peer-checked:scale-100
      transition-transform duration-200
    `}
            />
          </label>

          <p className="text-[13px]">More Payment Options</p>
        </div>
        <Image
          src={moreoptions}
          alt="moreoptions"
          width={35.28}
          height={22.28}
        />
      </div>

      {selected === "more" && <PaymentMoreModal />}

      <div className="flex justify-between pt-7">
         <p className="text-[13px] font-bold">Payment Options</p>
         <div className="border px-[2px] py-[6.42px] rounded flex justify-between"><Image  src={paypal} width={35.99} height={9.18}  alt="paypal"  /></div>
      </div>
    </div>
  );
};

export default Payment;
