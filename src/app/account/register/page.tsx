"use client";
import React from "react";
import Button from "../../../components/common/Button";
import { SubmitHandler, useForm } from "react-hook-form";
import { RiErrorWarningFill } from "react-icons/ri";
import CountryCodeSelect from "@/src/components/common/CountryCodeSelect";
import Input from "@/src/components/common/Input";


type Inputs = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phoneNumber: string;
  date: string;
};
export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    mode: "onChange",
  });

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    console.log("register form data", data)
  };

 
  return (
    <div className="flex justify-center border-b pb-32">
      <div className="pt-20 ">
        <h3 className="text-[#1e1e20] text-center mb-[20px]">CREATE ACCOUNT</h3>
        {(errors.email || errors.password) && (
          <div>
            <div className="flex items-center -ml-[3px] gap-[3px]">
              <RiErrorWarningFill className="size-[14.22px] text-red-500"/>
              <h2 className="text-[11px]">PLEASE ADJUST THE FOLLOWING:</h2>
              </div>
              
              <ul className="text-[11px] text-[#000000] pt-3 list-disc pl-4 underline underline-offset-[3px] py-5">
                <li>{errors.email?.message}</li>
                <li>{errors.password?.message}</li>
              </ul>
          </div>
        )}
        <form onSubmit={handleSubmit(onSubmit)}>
          <Input
            type={"text"}
            placeholder={"First name"}
            width={"w-[430px]"}
            padding={"pt-3 pb-[7px]"}
            placeholderSize={"placeholder:text-xs"}
            {...register("firstName")}
          />
          <Input
            type={"text"}
            placeholder={"Last name"}
            width={"w-[430px]"}
            padding={"pt-8 pb-[7px]"}
            placeholderSize={"placeholder:text-xs"}
            {...register("lastName")}
          />
          <Input
            type={"email"}
            placeholder={"Email"}
            width={"w-[430px]"}
            padding={"pt-8 pb-[7px]"}
            placeholderSize={"placeholder:text-xs"}
            {...register("email", {
              required: "Email can't be blank.",
              pattern: {
                value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
                message: "Email is invalid."
              },
            })}
            error={errors.email?.message}
          />
          <Input
            type={"password"}
            placeholder={"Password"}
            width={"w-[430px]"}
            padding={"pt-8 pb-[7px]"}
            placeholderSize={"placeholder:text-xs"}
            {...register("password", {
              required: "Password can't be blank.",
              minLength: {
                value: 5,
                message: "Password is too short (minimum is 5 characters).",
              },
            })}
            error={errors.password?.message}
          />
          <CountryCodeSelect/>
          <Input
            type={"text"}
            placeholder={"Phone number"}
            width={"w-[430px]"}
            padding={"pt-8 pb-[7px]"}
            placeholderSize={"placeholder:text-xs"}
            {...register("phoneNumber")}
          />
          <Input
            type={"date"}
            width={"w-[430px]"}
            placeholder="Date of Birth"
            padding={"pt-8 pb-[7px]"}
            placeholderSize={"placeholder:text-xs"}
            {...register("date")}
          />

          <Input type="checkbox" label={"*By clicking on 'Create', I consent to use of my data to receive by email, Nanushka news and offers and to the use of web tags to  measure my interaction with these communications. I can withdraw my consent at any time by using the unsubscribe mechanism present in   each newsletter sent. For more information on the processing of your data and your rights, you can consult our Privacy and Cookies    Notice."}
           padding="pt-4  pb-5"
           />

          <Button
            text={"Create"}
            btnClassName="bg-[#1e1e20] text-white text-[11px] mt-4 w-full py-[14.26px] "
          />
        </form>
      </div>
    </div>
  );
}
