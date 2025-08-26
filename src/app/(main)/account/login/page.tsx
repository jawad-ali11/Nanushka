"use client";
import Input from "@/src/components/common/Input";
import React, { useState } from "react";
import Button from "../../../../components/common/Button";
import { useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import toast from "react-hot-toast";
import { loginUser } from "@/src/services/auth";
import { FirebaseError } from "firebase/app";
import ForgotPasswordModal from "@/src/components/ForgotPasswordModal";

type LoginInputs = {
  email: string;
  password: string;
};
export default function Login() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginInputs>();

  const onSubmit: SubmitHandler<LoginInputs> = async (data) => {
    try {
      const user = await loginUser(data.email, data.password);
      toast.success(`Welcome back, ${user.user.email}!`);
      reset();
      router.push("/checkout");
    } catch (err) {
      if (err instanceof FirebaseError) {
        switch (err.code) {
          case "auth/user-not-found":
            toast.error("No account found with this email.");
            break;
          case "auth/wrong-password":
            toast.error("Incorrect password.");
            break;
          default:
            toast.error("Login failed. Try again.");
        }
      } else {
        toast.error("An unexpected error occurred.");
      }
      console.error("Login failed:", err instanceof Error ? err.message : err);
    }
  };

  const handleClick = () => {
    router.push("/account/register");
  };
  const [showForgotModal, setShowForgotModal] = useState(false);

  return (
    <div className=" flex justify-center border-b pb-20 sm:pb-28 md:pb-32">
      <div className="  pt-24 md:pt-16 ">
        <h3 className="text-[#1e1e20] text-center mb-6">LOGIN</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Input
            type={"email"}
            placeholder={"Email"}
            width={"w-[300px] sm:w-[400px]"}
            padding={"pt-3 pb-3"}
            placeholderSize={"placeholder:text-xs"}
            {...register("email", { required: "Email is required" })}
            error={errors.email?.message}
          />
          <Input
            type={"password"}
            placeholder={"Password"}
            width={"w-[300px]  sm:w-[400px]"}
            padding={"pt-8  pb-[7px]"}
            placeholderSize={"placeholder:text-xs"}
            {...register("password", { required: "Password is required" })}
            error={errors.password?.message}
          />

          <p
            className="underline underline-offset-[3px] text-[11px] w-fit text-[#BBBBBC]  pt-5 hover:text-[#1e1e20] hover:cursor-pointer"
            onClick={() => setShowForgotModal(true)}
          >
            Forgot your password?
          </p>

          <ForgotPasswordModal
            open={showForgotModal}
            onClose={() => setShowForgotModal(false)}
          />

          <Button
            text={"Sign in"}
            type="submit"
            btnClassName="mt-11 bg-[#1e1e20] text-white text-[11px] w-full py-[14.26px] "
          />
          <Button
            text={"Create account"}
            btnClassName=" text-[#1e1e20] border border-[#1e1e20] mt-4 text-[11px] w-full py-[14.26px] "
            onClick={handleClick}
          />
        </form>
      </div>
    </div>
  );
}
