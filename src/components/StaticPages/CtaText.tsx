import { PageData } from "@/src/types/contentful";
import React from "react";


type Props = {
  ctaText?: string;
  description?: string;
  ctaLink?: string;
};
const CtaText = ({  ctaText, description, ctaLink }: Props) => {
  return (
    <div>
      <p className="text-[#1e1e20] text-[11px] text-center  pt-16 pb-9">
        {typeof description === "string" ? description : ""}
      </p>

      <div className="flex justify-center">
        <p className="text-[#1e1e20] text-[11px] text-center w-[560px]">
          {typeof ctaText === "string" ? ctaText : ""}{" "}
          {ctaLink && (
            <span className="underline underline-offset-2 cursor-pointer hover:no-underline">
              here.
            </span>
          )}
        </p>
      </div>
    </div>
  );
};

export default CtaText;
