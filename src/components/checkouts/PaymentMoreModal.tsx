import Image from "next/image";
import React from "react";
import paypal from "../../assets/paypal.svg";

const PaymentMoreModal = () => {
  return (
    <div className="border border-[#dedede] px-[10px] pt-6 pb-3 mt-6">
      <div className="border border-[#dedede] flex gap-3   py-[12px] px-[13px]  cursor-pointer">
        <label className="relative flex items-center cursor-pointer">
          <input
            type="radio"
            checked
            className={`
      appearance-none
      peer
      w-[18px] h-[18px]
      border border-[#dedede]
      rounded-full
      bg-white
      transition-colors duration-200
      checked:border-black checked:border-[5px]
    `}
          />
          {/* Inner dot */}
          <span
            className={`
      absolute left-1/2 top-1/2
      -translate-x-1/2 -translate-y-1/2
      w-[2px] h-[2px]
      rounded-full
      bg-white
      scale-0
      peer-checked:scale-100
      transition-transform duration-200
    `}
          />
        </label>

        <p className="text-[13px] w-[400px]">PayPal</p>
        <Image src={paypal} alt="moreoptions" width={83.98} height={21.41} />
      </div>

      <p className="text-[13px] pt-[12px]">
        After clicking “Pay now”, you will be redirected to PayPal.com in order
        to complete your purchase securely.Please note: We cannot process the
        payment in your local currency at this time. The payment will be sent to
        your bank in Pound Sterling (£ 1050.20)
      </p>
    </div>
  );
};

export default PaymentMoreModal;
