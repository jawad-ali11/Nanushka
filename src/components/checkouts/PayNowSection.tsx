import React from "react";
import Button from "../common/Button";

const PayNowSection = () => {
  return (
    <div>
      <p className="text-[13px] pt-6 pb-[42px]">
        By clicking below and placing your order, you agree (i) to make your
        purchase from Global-e as merchant of record for this transaction,
        subject to Global-e's <span className="underline"> Terms & Conditions</span>; (ii) that your information
        will be handled by Global-e in accordance with the Global-e <span className="underline"> Privacy
        Policy </span>; and (iii) that your information (excluding the payment details)
        will be shared between Global-e and Nanushka.
      </p>

      <Button text="Pay now" btnClassName='bg-[#1e1e20]  text-white text-[13px] w-full py-[9px]'/>
    </div>
  );
};

export default PayNowSection;
