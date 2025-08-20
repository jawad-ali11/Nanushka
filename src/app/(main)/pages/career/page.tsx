import React from "react";
import { career } from "@/src/constants/career";

export default function Career() {
  return (
    <div className="border-b pb-12">
      <div className=" px-4 md:px-9 lgPlus:px-0 lgPlus:max-w-[760px]  lgPlus:mx-auto  mt-[138px]  ">
        <div className="lgPlus:pl-[25px]">
          <h1 className="mt-16 mb-4  font-light text-[#1e1e20] uppercase tracking-[0.6px]">
            Careers – Nanushka
          </h1>

          <h2 className="uppercase mt-[66px] text-[#1e1e20] font-light text-[13px] border-b border-b-[#e9e8e7] tracking-[0.6px] pb-[9px]">
            Open Positions
          </h2>
          <p className="text-xs text-[#1e1e20] font-light mb-4 mt-5 tracking-[0.384px]">
            Nanushka
          </p>

          <div className="pt-[14px] border-b">
            {career.map((item) => (
              <div
                className="flex  justify-between pb-[18px]   "
                key={item.name}
              >
                <div>
                  <p className="text-[11px] text-[#1e1e20] underline font-lato tracking-[0.384px]">
                    {item.name}
                  </p>
                </div>
                <div className="mt-[2.3px]">
                  <p className="font-light text-[11px] text-[#1e1e20] tracking-[0.352px] ]">
                    {item.city}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
