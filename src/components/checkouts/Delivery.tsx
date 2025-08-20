"use client";
import { useFormContext } from "react-hook-form";
import React from "react";
import CountryCodeSelect from "../common/CountryCodeSelect";
import Input from "../common/Input";

const Delivery = ({ title }: { title?: string }) => {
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

      <form action="" autoComplete="off">
        <CountryCodeSelect
          {...register("country")}
          isCountryName={true}
          style="border border-[#dedede] bg-white py-[15px] px-[10px]  transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
        />
        <div className="grid grid-cols-2 gap-[13px] pt-3">
          <Input
            type={"text"}
            placeholder="First name"
            border="border border-[#dedede]"
            padding={"py-[14.5px] pl-[10px]"}
            placeholderSize={
              "placeholder:text-[13px] placeholder:text-[#767676]"
            }
            focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
            {...register("firstName", {
              required: "Enter a first name",
              onBlur: () => trigger("firstName"),
              onChange: () => clearErrors("firstName"),
            })}
            isErrorIcon={false}
            error={errors.firstName?.message as string}
          />
          <Input
            type={"text"}
            placeholder="Last name"
            border="border border-[#dedede]"
            padding={"py-[14.5px] pl-[10px]"}
            placeholderSize={
              "placeholder:text-[13px] placeholder:text-[#767676]"
            }
            focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
            {...register("lastName", {
              required: "Enter a last name",
              onBlur: () => trigger("lastName"),
              onChange: () => clearErrors("lastName"),
            })}
            isErrorIcon={false}
            error={errors.lastName?.message as string}
          />
        </div>

        <div className="pt-3">
          <Input
            type={"text"}
            placeholder="Address, street name, building number"
            border="border border-[#dedede]"
            padding={"py-[14.5px] pl-[10px]"}
            placeholderSize={
              "placeholder:text-[13px] placeholder:text-[#767676]"
            }
            {...register("address", {
              required: "Enter an address",
              onBlur: () => trigger("address"),
              onChange: () => clearErrors("address"),
            })}
            isErrorIcon={false}
            error={errors.address?.message as string}
            focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
          />
        </div>

        <div className="pt-3">
          <Input
            type={"text"}
            placeholder="Apartment, suite, etc. (optional)"
            border="border border-[#dedede]"
            padding={"py-[14.5px] pl-[10px]"}
            placeholderSize={
              "placeholder:text-[13px] placeholder:text-[#767676]"
            }
            {...register("apartment")}
            focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
          />
        </div>

        <div className="grid grid-cols-2 gap-[13px] pt-3">
          <Input
            type={"text"}
            placeholder="City"
            border="border border-[#dedede]"
            padding={"py-[14.5px] pl-[10px]"}
            placeholderSize={
              "placeholder:text-[13px] placeholder:text-[#767676]"
            }
            {...register("city", {
              required: "Enter a city",
              onBlur: () => trigger("city"),
              onChange: () => clearErrors("city"),
            })}
            isErrorIcon={false}
            error={errors.city?.message as string}
            focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
          />
          <Input
            type={"text"}
            placeholder="Postal code"
            border="border border-[#dedede]"
            padding={"py-[14.5px] pl-[10px]"}
            placeholderSize={
              "placeholder:text-[13px] placeholder:text-[#767676]"
            }
            {...register("postalcode", {
              required: "Enter a ZIP / postal code",
              onBlur: () => trigger("postalcode"),
              onChange: () => clearErrors("postalcode"),
            })}
            isErrorIcon={false}
            error={errors.postalcode?.message as string}
            focus="bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
          />
        </div>

        <div className="pt-3">
          <Input
            type={"text"}
            placeholder="Phone"
            border="border border-[#dedede]"
            padding={"py-[14.5px] pl-[10px]"}
            placeholderSize={
              "placeholder:text-[13px] placeholder:text-[#767676]"
            }
            {...register("phone", {
              required: "Enter a phone number",
              pattern: {
                value: /^[0-9]{7,15}$/, // allows 7 to 15 digits
                message: "Enter a valid phone number",
              },
              onBlur: () => trigger("phone"),
              onChange: () => clearErrors("phone"),
            })}
            isErrorIcon={false}
            error={errors.phone?.message as string}
            focus={
              "bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
            }
          />
        </div>
      </form>
    </div>
  );
};

export default Delivery;
