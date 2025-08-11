import React from "react";
import { IoMdInformationCircle } from "react-icons/io";
import Form from "../common/Form";
import CountrySelect from "../common/CountrySelect";
import { FooterEntry } from "@/src/types/contentful";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { BLOCKS } from "@contentful/rich-text-types";
import Link from "next/link";

type Props = {
  data: FooterEntry[];
};

const Footer = ({ data }: Props) => {
  const references = data[0]?.fields.refrence;
  // console.log("in Footer data", references[0]);
  return (
    <div className="px-6 pt-32 pb-16 flex gap-4 max-w-[1440px] lg:flex-row flex-col">
      <div className="w-[412px] lg:w-[450px]">
        <div className="flex items-center gap-2 mb-9">
          <p className="text-xs text-[#1e1e20]">Nanushka First Glance</p>
          <IoMdInformationCircle className="text-[#1e1e20] mt-[1px] size-[13.54px]" />
        </div>
        <Form />

        <div className="flex gap-2 pt-16 lgPlus:pb-0 pb-8">
          <p className="text-[11px] text-[#1e1e20]">Ship to:</p>
          <CountrySelect />
        </div>
        <div className="text-[#1e1e20] text-[10px] pt-28 hidden  lg:flex">
          <p> © 2025,</p>
          <Link href={"/"}>
            {" "}
            <p className="pl-1 hover:underline cursor-pointer underline-offset-[3px]">
              {" "}
              Nanushka
            </p>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 lg:w-[1000px]">
        {Array.isArray(references) &&
          references.map((section, index) => (
            <div key={index}>
              <h3 className="text-xs text-[#1e1e20] mb-5">
                {section.fields.heading}
              </h3>
              <div className="text-[11px] text-[#1e1e20]">
                {documentToReactComponents(section.fields.subTabs, {
                  renderNode: {
                    [BLOCKS.LIST_ITEM]: (node, children) => (
                      <li className="mb-2  cursor-pointer hover:underline underline-offset-2">
                        {children}
                      </li>
                    ),
                  },
                })}
              </div>
              <hr className="block lg:hidden mt-9 mb-5" />
            </div>
          ))}
      </div>

      <div className="text-[#1e1e20] text-[10px] pt-16 flex gap-1 lg:hidden">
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
