import Link from "next/link";
import React from "react";


type Props = {
  ctaText?: string;
  description?: string;
  ctaLink?: string;
};
const CtaText = ({  ctaText, description, ctaLink }: Props) => {
  return (
    <div>
      <p className="text-[#1e1e20] font-light tracking-[0.352px] text-[11px] text-center px-4  pt-[80px] pb-9">
        {typeof description === "string" ? description : ""}
      </p>

      <div className="flex justify-center">
        <p className="text-[#1e1e20] font-light tracking-[0.352px] text-[11px] text-center w-[560px]">
          {typeof ctaText === "string" ? ctaText : ""}{" "}
          {ctaLink && (
            <Link href={`/collections/${ctaLink}`}>
            <span className="underline underline-offset-[3px] cursor-pointer hover:no-underline">
              here
            </span>
            </Link>
          )}
          .
        </p>
      </div>
    </div>
  );
};

export default CtaText;
