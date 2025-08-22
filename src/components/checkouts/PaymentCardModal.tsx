"use client";
import React from "react";
import { useFormContext } from "react-hook-form";
import Input from "../common/Input";

const PaymentCardModal = () => {
  const {
    register,
    formState: { errors },
    trigger,
    clearErrors,
  } = useFormContext();
  return (
    <div className="border-t border-l border-r bg-[#f4f4f4] border-[#dedede] px-[10px] pt-3 pb-3">
      <Input
        type={"text"}
        placeholder="Card number"
        border="border"
        padding={"py-[14.5px] pl-[10px]"}
        placeholderSize={"placeholder:text-[13px] placeholder:text-[#767676]"}
        focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
        isErrorIcon={false}
        error={errors.cardNumber?.message as string}
        {...register("cardNumber", {
          required: "Enter a valid card number",
          validate: (value) => {
            const digits = value.replace(/\s/g, "");
            if (digits.length === 15) return true;
            return "Enter a valid card number";
          },
          onBlur: () => trigger("cardNumber"),
          onChange: (e) => {
            let value = e.target.value.replace(/\D/g, "");

            if (value.length > 15) {
              value = value.slice(0, 15);
            }

            
            if (value.length > 4 && value.length <= 10) {
              value = value.slice(0, 4) + " " + value.slice(4);
            } else if (value.length > 10) {
              value =
                value.slice(0, 4) +
                " " +
                value.slice(4, 10) +
                " " +
                value.slice(10, 15);
            }

            e.target.value = value.trim();
            clearErrors("cardNumber");
          },
        })}
      />
      <div className="flex gap-3 py-3">
        <Input
          type={"expiry"}
          placeholder="Expiration date (MM / YY)"
          border="border"
          width="w-[235px]"
          padding={"py-[14.5px] pl-[10px]"}
          placeholderSize={"placeholder:text-[13px] placeholder:text-[#767676]"}
          focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
          isErrorIcon={false}
          {...register("expiry", {
            required: "Enter a valid expiration date",
            pattern: {
              value: /^(0[1-9]|1[0-2])\/(\d{2}|\d{4})$/,
              message: "Enter a valid date (MM/YY)",
            },
            onBlur: () => trigger("expiry"),
            onChange: (e) => {
              let val = e.target.value.replace(/\D/g, ""); // keep digits only
              if (val.length >= 3) {
                val = val.slice(0, 2) + "/" + val.slice(2, 4); // insert slash
              }
              if (val.length > 5) {
                val = val.slice(0, 5); // max 5 chars
              }
              e.target.value = val;
              clearErrors("expiry");
            },
          })}
          error={errors.expiry?.message as string}
        />
        <Input
          type={"text"}
          placeholder="Security code"
          border="border"
          maxLength={4}
          width="w-[235px]"
          padding={"py-[14.5px] pl-[10px]"}
          placeholderSize={"placeholder:text-[13px] placeholder:text-[#767676]"}
          focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
          isErrorIcon={false}
          error={errors.cvv?.message as string}
          {...register("cvv", {
            required: "Enter the CVV or security code on your card",
            pattern: {
              value: /^[0-9]{3,4}$/,
              message: "Enter the CVV or security code on your card",
            },
            onBlur: () => trigger("cvv"),
            onChange: (e) => {
              e.target.value = e.target.value.replace(/\D/g, "");
              clearErrors("cvv");
            },
          })}
        />
      </div>

      <Input
        type={"text"}
        placeholder="Name on card"
        border="border"
        padding={"py-[14.5px] pl-[10px]"}
        placeholderSize={"placeholder:text-[13px] placeholder:text-[#767676]"}
        focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
        isErrorIcon={false}
        error={errors.cardName?.message as string}
        {...register("cardName", {
          required: "Enter your name exactly as it’s written on your card",
          onBlur: () => trigger("cardName"),
          onChange: () => clearErrors("cardName"),
        })}
      />

      <Input
        type="checkbox"
        cursor={"cursor-pointer"}
        defaultChecked
        padding="pt-3"
        label="Use shipping address as billing address"
        labelClassName="text-[13px]"
      />
    </div>
  );
};

export default PaymentCardModal;
