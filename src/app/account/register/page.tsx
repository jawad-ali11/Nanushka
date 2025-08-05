"use client";
import Input from "@/src/components/common/Input";
import React from "react";
import Button from "../../../components/common/Button";
import { SubmitHandler, useForm } from "react-hook-form";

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
    watch,
    formState: { errors },
  } = useForm<Inputs>({
    mode: "onChange",
  });

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    console.log(data);
  };
  return (
    <div className="flex justify-center border-b pb-32">
      <div className="pt-16 ">
        <h3 className="text-[#1e1e20] text-center mb-[20px]">CREATE ACCOUNT</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Input
            type={"text"}
            placeholder={"First name"}
            width={"w-[400px]"}
            padding={"pt-3 pb-[7px]"}
            placeholderSize={"placeholder:text-xs"}
            {...register("firstName")}
          />
          <Input
            type={"text"}
            placeholder={"Last name"}
            width={"w-[400px]"}
            padding={"pt-8 pb-[7px]"}
            placeholderSize={"placeholder:text-xs"}
            {...register("lastName")}
          />
          <Input
            type={"email"}
            placeholder={"Email"}
            width={"w-[400px]"}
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
            width={"w-[400px]"}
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
          <Input
            type={"text"}
            placeholder={"Phone number"}
            width={"w-[400px]"}
            padding={"pt-8 pb-[7px]"}
            placeholderSize={"placeholder:text-xs"}
            {...register("phoneNumber")}
          />
          <Input
            type={"date"}
            width={"w-[400px]"}
            padding={"pt-8 pb-[7px]"}
            placeholderSize={"placeholder:text-xs"}
            {...register("date")}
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
