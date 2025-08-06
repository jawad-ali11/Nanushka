import React from "react";
import Input from "./Input";
import SelectBox from "./SelectBox";

const Form = () => {
  return (
    <form>
      <div className="grid grid-cols-2  gap-y-6  w-[312px] ">
        <Input
          placeholder={"First Name*"}
          required={true}
          width={"w-[193px] lg:w-[149px]"}
          padding={"pb-2"}
        />
        <Input
          placeholder={"Last Name"}
          width={"w-[193px]  lg:w-[149px]"}
          padding={"pb-2"}
        />
        <Input
          placeholder={"Date of Birth"}
          required={true}
          width={"w-[193px] lg:w-[149px]"}
        />
        <SelectBox width={"w-[193px]  lg:w-[149px]"} />
      </div>
      <div className="w-[398px] lg:w-[307px] pt-6">
        <Input
          placeholder={"Your Email Address*"}
          required={true}
          btnText={"Subscribe"}
          padding={"pb-[7.5px]"}
        />
      </div>
    </form>
  );
};

export default Form;
