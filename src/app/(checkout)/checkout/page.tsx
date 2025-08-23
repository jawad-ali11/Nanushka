"use client";
import { useForm, FormProvider } from "react-hook-form";
import BillingAddress from "@/src/components/checkouts/BillingAddress";
import Contact from "@/src/components/checkouts/Contact";
import Delivery from "@/src/components/checkouts/Delivery";
import PayNowSection from "@/src/components/checkouts/PayNowSection";
import ShippingMethod from "@/src/components/checkouts/ShippingMethod";
import OrderSummary from "@/src/components/checkouts/OrderSummary";
import { useRouter } from "next/navigation";
import LogoBar from "@/src/components/checkouts/LogoBar";
import PriceBar from "@/src/components/checkouts/PriceBar";
import { requireAuth } from "@/src/utils/auth";
import toast from "react-hot-toast";

export default function CheckoutPage() {
  const router = useRouter();
  const methods = useForm({
    mode: "onTouched",
  });
  const { reset } = methods;

  const submitCheckout = async () => {
    if (!requireAuth()) {
      toast.error("Please login before checking out.");
      router.push("/account/login");
      return;
    }
    const cartItems = JSON.parse(localStorage.getItem("cartItems") || "[]");

    try {
      const res = await fetch("/api/stripe-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cartItems }),
      });
      const data = await res.json();
      if (data.url) {
        router.push(data.url);
      }
    } catch (error) {
      console.error(error);
    }
  };
  const onSubmit = async () => {
    await submitCheckout();
    reset();
  };
  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="bg-[#f9f9f9]"
      >
        <div className="flex flex-col items-center mdPlus:items-start mdPlus:flex-row  justify-center mx-auto max-w-[1440px]">
          <div className="block w-full mdPlus:hidden">
            <LogoBar />
            <PriceBar />
          </div>
          <div className="w-full sm:w-[580px] mdPlus:w-[570px] p-5 mdPlus:pl-[30px] mdPlus:pr-[33px] mdPlus:border-r pb-8 border-[#dedede] mdPlus:pt-[32px]  ">
            <Contact />
            <Delivery title="Delivery" prefix="shipping" />
            <ShippingMethod />
            {/* <Payment /> */}
            <BillingAddress />
            <PayNowSection />
          </div>
          <div className="w-[480px] hidden mdPlus:block p-[35px] h-screen sticky top-0">
            <OrderSummary />
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
