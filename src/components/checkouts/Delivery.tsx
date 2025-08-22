"use client";
import { useFormContext } from "react-hook-form";
import React from "react";
import CountryCodeSelect from "../common/CountryCodeSelect";
import Input from "../common/Input";

const Delivery = ({ title, prefix }: { title?: string; prefix?: string }) => {
  const {
    register,
    trigger,
    clearErrors,
    formState: { errors },
  } = useFormContext();
  return (
    <div>
      {title && (
        <h1 className="text-[19px] pt-[38px] uppercase font-bold text-black pb-[10px]">
          {title}
        </h1>
      )}

      <CountryCodeSelect
        {...register(`${prefix}_country`)}
        isCountryName={true}
        style="border border-[#dedede] bg-white py-[15px] px-[10px]  transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
      />
      <div className="grid sm:grid-cols-2 gap-[13px] pt-3">
        <Input
          type={"text"}
          placeholder="First name"
          border="border border-[#dedede]"
          padding={"py-[14.5px] pl-[10px]"}
          placeholderSize={"placeholder:text-[13px] placeholder:text-[#767676]"}
          focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
          {...register(`${prefix}_firstName`, {
            required: "Enter a first name",
            onBlur: () => trigger(`${prefix}_firstName`),
            onChange: () => clearErrors(`${prefix}_firstName`),
          })}
          isErrorIcon={false}
          error={errors[`${prefix}_firstName`]?.message as string}
        />
        <Input
          type={"text"}
          placeholder="Last name"
          border="border border-[#dedede]"
          padding={"py-[14.5px] pl-[10px]"}
          placeholderSize={"placeholder:text-[13px] placeholder:text-[#767676]"}
          focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
          {...register(`${prefix}_lastName`, {
            required: "Enter a last name",
            onBlur: () => trigger(`${prefix}_lastName`),
            onChange: () => clearErrors(`${prefix}_lastName`),
          })}
          isErrorIcon={false}
          error={errors[`${prefix}_lastName`]?.message as string}
        />
      </div>

      <div className="pt-3">
        <Input
          type={"text"}
          placeholder="Address, street name, building number"
          border="border border-[#dedede]"
          padding={"py-[14.5px] pl-[10px]"}
          placeholderSize={"placeholder:text-[13px] placeholder:text-[#767676]"}
          {...register(`${prefix}_address`, {
            required: "Enter an address",
            onBlur: () => trigger(`${prefix}_address`),
            onChange: () => clearErrors(`${prefix}_address`),
          })}
          isErrorIcon={false}
          error={errors[`${prefix}_address`]?.message as string}
          focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
        />
      </div>

      <div className="pt-3">
        <Input
          type={"text"}
          placeholder="Apartment, suite, etc. (optional)"
          border="border border-[#dedede]"
          padding={"py-[14.5px] pl-[10px]"}
          placeholderSize={"placeholder:text-[13px] placeholder:text-[#767676]"}
          {...register(`${prefix}_apartment`)}
          focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-[13px] pt-3">
        <Input
          type={"text"}
          placeholder="City"
          border="border border-[#dedede]"
          padding={"py-[14.5px] pl-[10px]"}
          placeholderSize={"placeholder:text-[13px] placeholder:text-[#767676]"}
          {...register(`${prefix}_city`, {
            required: "Enter a city",
            onBlur: () => trigger(`${prefix}_city`),
            onChange: () => clearErrors(`${prefix}_city`),
          })}
          isErrorIcon={false}
          error={errors[`${prefix}_city`]?.message as string}
          focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
        />
        <Input
          type={"text"}
          placeholder="Postal code"
          border="border border-[#dedede]"
          padding={"py-[14.5px] pl-[10px]"}
          placeholderSize={"placeholder:text-[13px] placeholder:text-[#767676]"}
          {...register(`${prefix}_postalcode`, {
            required: "Enter a ZIP / postal code",
            onBlur: () => trigger(`${prefix}_postalcode`),
            onChange: () => clearErrors(`${prefix}_postalcode`),
          })}
          isErrorIcon={false}
          error={errors[`${prefix}_postalcode`]?.message as string}
          focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
        />
      </div>

      <div className="pt-3">
        <Input
          type={"phone"}
          placeholder="Phone"
          border="border border-[#dedede]"
          padding={"py-[14.5px] pl-[10px]"}
          placeholderSize={"placeholder:text-[13px] placeholder:text-[#767676]"}
          {...register(`${prefix}_phone`, {
            required: "Enter a phone number",
            pattern: {
              value: /^[0-9]{7,15}$/,
              message: "Enter a valid phone number",
            },
            onBlur: () => trigger(`${prefix}_phone`),
            onChange: (e) => {
              e.target.value = e.target.value.replace(/\D/g, "");
              clearErrors(`${prefix}_phone`);
            },
          })}
          isErrorIcon={false}
          error={errors[`${prefix}_phone`]?.message as string}
          focus={
            "bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
          }
        />
      </div>
    </div>
  );
};

export default Delivery;
