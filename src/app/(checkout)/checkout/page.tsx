"use client";
import { useForm, FormProvider } from "react-hook-form";

import BillingAddress from "@/src/components/checkouts/BillingAddress";
import Contact from "@/src/components/checkouts/Contact";
import Delivery from "@/src/components/checkouts/Delivery";
import Payment from "@/src/components/checkouts/Payment";
import PayNowSection from "@/src/components/checkouts/PayNowSection";
import ShippingMethod from "@/src/components/checkouts/ShippingMethod";

export default function CheckoutPage() {
  const methods = useForm({
    mode: "onTouched",
  });
  const onSubmit = () => {
    console.log("Form submitted:");
  };
  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <div className="flex bg-[#f9f9f9] pb-10 justify-center max-w-[1440px]">
          <div className="w-[560px] pl-[27px] pr-7 border-r pt-[32px] ">
            <Contact />
            <Delivery title="Delivery" />
            <ShippingMethod />
            <Payment />
            <BillingAddress />
            <PayNowSection />
          </div>
          <div className="w-[480px] h-screen ">
            {/* <button type="submit" className="bg-black text-white px-4 py-2">
              Submit
            </button> */}
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
