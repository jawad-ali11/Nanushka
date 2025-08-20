import React from "react";

const ShippingMethod = () => {
  return (
    <div className="pt-6">
      <h1 className="text-[19px] uppercase font-bold text-black pb-[10px]">
        Shipping method
      </h1>
      <div className="border border-[#1e1e20] bg-[#f6f6f7] flex justify-between p-[13px]">
        <div>
          <p className="text-[13px]">Standard Delivery</p>
          <p className="text-[13px] text-[#686869]">13 to 14 business days</p>
        </div>
        <div>
          <p className="text-[13px] font-bold">Free</p>
        </div>
      </div>
    </div>
  );
};

export default ShippingMethod;
