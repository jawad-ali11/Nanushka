"use client";
import React from "react";
import { IoMdInformationCircle } from "react-icons/io";
import Form from "../../utils/Form";
import Link from "next/link";
import { FooterEntry } from "@/src/types/contentful";
import { usePathname } from "next/navigation";
import CountrySelect from "@/src/utils/CountrySelect";

interface FooterProps {
  data: FooterEntry[];
}

const Footer = ({ data }: FooterProps) => {
  const pathName = usePathname();
  return (
    <div className="px-3 sm:px-6 pt-32 pb-16 flex gap-10 justify-between   lg:flex-row flex-col">
      <div className="w-[300px] pr-3 sm:pr-12 sm:w-[330px]">
        <div className="flex items-center gap-2 mb-9">
          <p className="text-xs font-light text-[#1e1e20]">
            Nanushka First Glance
          </p>
          <IoMdInformationCircle className="text-[#1e1e20] mt-[1px] size-[13.54px]" />
        </div>
        <Form />

        <div className="flex items-center gap-2 pt-14 lgPlus:pb-0 pb-8">
          <p className="text-[11px] tracking-[0.6px] font-light text-[#1e1e20]">
            Ship to:
          </p>
          <CountrySelect />
        </div>
        <div className="text-[#1e1e20] tracking-[0.6px] font-light text-[10px] pt-[108px] hidden  lg:flex">
          <p> © 2025,</p>
          <Link href={"/"}>
            <p className="pl-1 hover:underline cursor-pointer underline-offset-[3px]">
              Nanushka
            </p>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 lg:w-[900px]">
        {data.map((footerEntry) => (
          <div key={footerEntry.sys.id}>
            <h3 className="text-xs font-light text-[#1e1e20] tracking-[0.352px] mb-5">
              {typeof footerEntry.fields.title === "string"
                ? footerEntry.fields.title
                : ""}
            </h3>
            <ul>
              {Array.isArray(footerEntry.fields.subTabs) &&
                footerEntry.fields.subTabs.map((subTab) => {
                  const hasContent = subTab.fields.slug && subTab.fields.slug.trim() !== "";
                  return (
                    <li
                      key={subTab.sys.id}
                      className={`${
                        pathName === "/" + subTab.fields.slug
                          ? "underline"
                          : "no-underline"
                      } text-[11px] tracking-[0.352px] font-light text-[#1e1e20] mb-3 hover:underline underline-offset-[3px]`}
                    >
                      {hasContent ? (
                        <Link href={`/${subTab.fields.slug}`}>
                          {subTab.fields.title}
                        </Link>
                      ) : (
                        <span>{subTab.fields.title}</span>
                      )}
                    </li>
                  );
                })}
            </ul>
            <hr className="block lg:hidden mt-9 mb-5" />
          </div>
        ))}
      </div>

      <div className="text-[#1e1e20] font-light text-[10px] pt-16 flex gap-1 lg:hidden">
        <p> © 2025, </p>
        <Link href={"/"}>
          <p className="pl-1 hover:underline cursor-pointer underline-offset-[3px]">
            Nanushka
          </p>
        </Link>
      </div>
    </div>
  );
};

export default Footer;
