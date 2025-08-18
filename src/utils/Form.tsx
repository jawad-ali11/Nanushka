"use client";
import React, { useState } from "react";
import Input from "../components/common/Input";
import SelectBox from "./SelectBox";
import { useForm } from "react-hook-form";
import { HiCheckCircle } from "react-icons/hi2";

type FormValues = {
  firstName: string;
  lastName: string;
  dob: string;
  categories: string;
  email: string;
};
const Form = () => {
  const { register, handleSubmit, reset } = useForm<FormValues>();
  const [result, setResult] = useState("");
  const onSubmit = async (data: FormValues) => {
    // convert to FormData because Web3Forms expects it
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value);
    });

    formData.append("access_key", "bcdf915b-b114-4a32-9423-47d7cfd672f1");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const resData = await response.json();

    if (resData.success) {
      setResult("Thanks for subscribing");
      reset();
    } else {
      console.error("Error:", resData);
      setResult(resData.message);
    }
  };
  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-2 mb-6  gap-4">
          <Input
            placeholder={"First Name*"}
            padding={"pb-[7px]"}
            width={"w-[148px]"}
            {...register("firstName")}
          />
          <Input
            placeholder={"Last Name"}
            width={"w-[148px]"}
            padding={"pb-[7px]"}
            {...register("lastName")}
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <Input
            placeholder={"Date of Birth"}
            type={"date"}
            padding={"pb-[7px]"}
            width={"w-[148px]"}
            {...register("dob")}
          />
          <SelectBox options={["Categories", "Womenswear", "Menswear", "Both"]} border={'border-b'} {...register("categories")} />
        </div>

        <Input
          placeholder={"Your Email Address*"}
          btnText={"Subscribe"}
          padding={"pb-[7px]"}
          {...register("email")}
        />
      </form>
      {result && (
        <p className="mt-5 flex gap-2 items-center  uppercase tracking-[0.6px] text-xs text-[#1e1e20]">
          <span className="">
            
            <HiCheckCircle size={14}  />
          </span>
          {result}
        </p>
      )}
    </>
  );
};

export default Form;
