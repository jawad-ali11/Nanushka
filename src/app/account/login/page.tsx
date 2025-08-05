'use client';
import Input from "@/src/components/common/Input";
import React from "react";
import Button from "../../../components/common/Button";
import { useRouter } from "next/navigation";

export default  function Login() {
  const router = useRouter();

  const handleClick = () => {
    router.push('/account/register')
  }
  return (
    <div className="flex justify-center border-b pb-32">
      <div className="pt-16 ">
        <h3 className="text-[#1e1e20] text-center mb-[20px]">LOGIN</h3>
        <Input
          type={"email"}
          placeholder={"Email"}
          width={"w-[400px]"}
          padding={"pt-3 pb-[7px]"}
          placeholderSize={"placeholder:text-xs"}
        />
        <Input
          type={"password"}
          placeholder={"Password"}
          width={"w-[400px]"}
          padding={"pt-8 pb-[7px]"}
          placeholderSize={"placeholder:text-xs"}
        />

        <p className="underline underline-offset-[3px] text-[11px] w-fit text-[#BBBBBC] pb-10 pt-5 hover:text-[#1e1e20] hover:cursor-pointer">
          Forgot your password?
        </p>

        <Button
          text={"Sign in"}
          btnClassName="bg-[#1e1e20] text-white text-[11px] w-full py-[14.26px] "
        />
        <Button
          text={"Create account"}
          btnClassName=" text-[#1e1e20] border border-[#1e1e20] mt-4 text-[11px] w-full py-[14.26px] "
          onClick={handleClick}
        />
      </div>
    </div>
  );
}
