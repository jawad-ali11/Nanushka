"use client";
import React, { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { RiErrorWarningFill } from "react-icons/ri";
import CountryCodeSelect from "@/src/components/common/CountryCodeSelect";
import Input from "@/src/components/common/Input";
import Button from "@/src/components/common/Button";
import { registerUser } from "@/src/services/auth";
import toast from "react-hot-toast";
import { FirebaseError } from "firebase/app";
import { useRouter } from "next/navigation";
type Inputs = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phoneNumber: string;
  countryCode: string;
};
export default function Register() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Inputs>({
    mode: "onChange",
  });

  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setLoading(true);
    try {
      const { countryCode, phoneNumber, ...rest } = data;
      const fullPhoneNumber = `${countryCode}${phoneNumber}`;
      await registerUser({
        ...rest,
        phoneNumber: fullPhoneNumber,
      });
      toast.success("Account created successfully!");
      router.push("/account/login");
      reset();
    } catch (err) {
      if (err instanceof FirebaseError) {
        switch (err.code) {
          case "auth/email-already-in-use":
            toast.error("This email is already registered. Try logging in.");
            break;

          default:
            toast.error("Something went wrong. Try again.");
        }
      } else {
        toast.error(" An unexpected error occurred.");
      }
      console.error(
        "Registration failed:",
        err instanceof Error ? err.message : err
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-12 sm:flex   sm:justify-center border-b pb-20 sm:pb-28 md:pb-32">
      <div className="pt-24  md:pt-20 ">
        <h3 className="text-[#1e1e20] text-center mb-10 sm:mb-7">CREATE ACCOUNT</h3>
        {(errors.email || errors.password) && (
          <div>
            <div className="flex items-center -ml-[3px] gap-[3px]">
              <RiErrorWarningFill className="size-[14.22px] text-red-500" />
              <h2 className="text-[11px]">PLEASE ADJUST THE FOLLOWING:</h2>
            </div>

            <ul className="text-[11px] text-[#000000] pt-3 list-disc pl-4 underline underline-offset-[3px] py-5">
              {errors.email?.message && <li>{errors.email?.message}</li>}
              {errors.password?.message && <li>{errors.password?.message}</li>}
            </ul>
          </div>
        )}
        <form onSubmit={handleSubmit(onSubmit)}>
          <Input
            type={"text"}
            placeholder={"First name"}
            width={" sm:w-[430px]"}
            placeholderSize={"placeholder:text-xs"}
            {...register("firstName")}
          />
         <Input
            type={"text"}
            placeholder={"Last name"}
            width={"sm:w-[430px]"}
            padding={"pt-8 pb-[7px]"}
            placeholderSize={"placeholder:text-xs"}
            {...register("lastName")}
          />
          <Input
            type={"email"}
            placeholder={"Email"}
            width={"sm:w-[430px]"}
            padding={"pt-8 pb-[7px]"}
            placeholderSize={"placeholder:text-xs"}
            {...register("email", {
              required: "Email can't be blank.",
              pattern: {
                value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
                message: "Email is invalid.",
              },
            })}
            error={errors.email?.message}
            isRedBorder={false}
          />
          <Input
            type={"password"}
            placeholder={"Password"}
            width={"sm:w-[430px]"}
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
            isRedBorder={false}
          />
          <CountryCodeSelect {...register("countryCode")} />
          <Input
            type={"text"}
            placeholder={"Phone number"}
            width={"sm:w-[430px]"}
            padding={"pt-8 pb-[7px]"}
            placeholderSize={"placeholder:text-xs"}
            {...register("phoneNumber", {
              onChange: (e) => {
                let value = e.target.value.replace(/\D/g, "");
                if (value.startsWith("0")) {
                  value = value.slice(1);
                }
                e.target.value = value;
              },
            })}
          />

          <Input
            type="checkbox"
            label={
              "*By clicking on 'Create', I consent to use of my data to receive by email, Nanushka news and offers and to the use of web tags to  measure my interaction with these communications. I can withdraw my consent at any time by using the unsubscribe mechanism present in   each newsletter sent. For more information on the processing of your data and your rights, you can consult our Privacy and Cookies    Notice."
            }
            padding="pt-4  pb-5"
          />

          <Button
            type="submit"
            text={loading ? "Creating..." : "Create"}
            btnClassName="bg-[#1e1e20] text-white text-[11px] mt-4 w-full py-[14.26px] "
          />
        </form> 
      </div>
    </div>
  );
}
