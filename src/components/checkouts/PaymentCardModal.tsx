import React from "react";
import Input from "../common/Input";

const PaymentCardModal = () => {
  return (
    <div className="border-t border-l border-r bg-[#f4f4f4] border-[#dedede] px-[10px] pt-3 pb-3">
      <Input
        type={"text"}
        placeholder="Card number"
        border="border"
        padding={"py-[14.5px] pl-[10px]"}
        placeholderSize={"placeholder:text-[13px] placeholder:text-[#767676]"}
        focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
        onChange={(e) => {
          const digitsOnly = e.target.value.replace(/\D/g, "");
          e.target.value = digitsOnly;
        }}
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
          onChange={(e) => {
            const digitsOnly = e.target.value.replace(/\D/g, "");
            e.target.value = digitsOnly;
          }}
        />
      </div>

      <Input
        type={"text"}
        placeholder="Name on card"
        border="border"
        padding={"py-[14.5px] pl-[10px]"}
        placeholderSize={"placeholder:text-[13px] placeholder:text-[#767676]"}
        focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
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
