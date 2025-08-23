"use client";
import { useFormContext } from "react-hook-form";
import React from "react";
import Input from "../common/Input";
import Link from "next/link";


const Contact = () => {
  const {
    register,
    trigger,
    clearErrors,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
     
      <div className="flex  justify-between">
        <h1 className="text-[19px] font-bold text-black">CONTACT</h1>
        <Link href={"/account/login"}>
          <p className="underline  cursor-pointer text-[13px] pt-[7px]">
            Log in
          </p>
        </Link>
      </div>

      <div className="mt-[10px]">
        <Input
          type={"email"}
          placeholder="Email"
          border="border border-[#dedede]"
          padding={"py-[14.5px] pl-[10px]"}
          placeholderSize={"placeholder:text-[13px] placeholder:text-[#767676]"}
          focus={
            "bg-white transition-colors duration-300 focus-within:border-[#1e1e20] focus-within:border-2"
          }
          error={errors?.email?.message as string}
          isErrorIcon={false}
          {...register("email", {
            required: "Enter an email",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email",
            },
            onBlur: () => trigger("email"),
            onChange: () => clearErrors("email"), 
          })}
        />
        <Input
          type="checkbox"
          cursor={"cursor-pointer"}
          defaultChecked
          padding="pt-3"
          label="Sign up for The Nanushka Circle to receive 10% off your first order."
          labelClassName="text-[13px]"
        />
      </div>
    </div>
  );
};

export default Contact;
