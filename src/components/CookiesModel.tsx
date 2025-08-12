import Image from "next/image";
import React, { useEffect } from "react";
import onTrust from "../assets/onTrustLogo.png";
import Link from "next/link";
import Button from "./common/Button";
import powered_by_logo from "../assets/powered_by_logo.svg";
import Preference from "./Preference";
import { AnimatePresence, motion } from "framer-motion";
interface Props {
  setIsOpen: (isOpen: boolean) => void;
  isOpen: boolean;
}
const CookiesModel = ({isOpen, setIsOpen}:Props) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <div className="w-screen  fixed z-50 top-[38px]  flex  justify-center">
      <AnimatePresence >
        
        <motion.div
          initial={{ opacity: 0.3 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.3 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="bg-white h-[575px] w-[575px] rounded-[2.5px] shadow-[0px_2px_10px_-3px_#999]"
        >
          <div className="border-b pb-[18px] pt-5 pl-[30px] ">
            <Image src={onTrust} width={120} height={21} alt="company logo" />
          </div>

          <div className="pr-[3px]">
            <div
              className="ml-[30px] mt-[19px] pr-[33px] h-[385px] overflow-y-scroll overflow-x-hidden
          [&::-webkit-scrollbar]:w-[11px]
  [&::-webkit-scrollbar-track]:bg-transparent
  [&::-webkit-scrollbar-thumb]:bg-[#d8d8d8]
  
  [&::-webkit-scrollbar-thumb]:rounded-lg"
            >
              <h2 className="text-xs uppercase   text-[#1e1e20] mb-[10px]  font-bold">
                Privacy Preference Center
              </h2>
              <p className="text-[11px]  text-[#1e1e20] leading-[1.5] w-[501px] mb-[25px]">
                When you visit any website, it may store or retrieve information
                on your browser, mostly in the form of cookies. This information
                might be about you, your preferences or your device and is
                mostly used to make the site work as you expect it to. The
                information does not usually directly identify you, but it can
                give you a more personalized web experience. Because we respect
                your right to privacy, you can choose not to allow some types of
                cookies. Click on the different category headings to find out
                more and change our default settings. However, blocking some
                types of cookies may impact your experience of the site and the
                services we are able to offer. <br />
                <Link href={"https://cookiepedia.co.uk/giving-consent-to-cookies"} className="underline hover:no-underline">
                  More information
                </Link>
              </p>

              <h2 className="text-xs uppercase  text-[#1e1e20] mb-[10px] font-bold">
                Manage Consent Preferences
              </h2>

              <div className="mt-5">
                <Preference
                  title={" Performance Cookies"}
                  desc={
                    " These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They   help us to know which pages are the most and least popular and see how visitors move around the site. All information these   cookies collect is aggregated and therefore anonymous. If you    do not allow these cookies we will not know when you have  visited our site, and will not be able to monitor its  performance."
                  }
                />
                <Preference
                  title={"Functional Cookies"}
                  desc={
                    "These cookies enable the website to provide enhanced functionality and personalisation. They may be set by us or by third party providers whose services we have added to our pages. If you do not allow these cookies then some or all of these services may not function properly."
                  }
                />
                <Preference
                  title="Targeting Cookies"
                  desc={
                    "These cookies may be set through our site by our advertising partners. They may be used by those companies to build a profile of your interests and show you relevant adverts on other sites. They do not store directly personal information, but are based on uniquely identifying your browser and internet device. If you do not allow these cookies, you will experience less targeted advertising."
                  }
                />

                <Preference
                  title="Strictly Necessary Cookies"
                  desc={
                    "These cookies are necessary for the website to function and cannot be switched off in our systems. They are usually only set in response to actions made by you which amount to a request for services, such as setting your privacy preferences, logging in or filling in forms. You can set your browser to block or alert you about these cookies, but some parts of the site will not then work. These cookies do not store any personally identifiable information."
                  }
                />
              </div>
            </div>
          </div>
          <div className="w-full border-t mt-[14px] flex justify-end pt-[19px] pr-5 pb-[10px]">
            <Button
                onClick={() => setIsOpen(false)}
              text={"Confirm My Choices"}
              btnClassName="bg-[#1e1e20] text-white text-[11px] py-[10.25px] tracking-[0.88px] px-[31.71px] hover:opacity-80"
            />
          </div>

          <div className="bg-[#f4f4f4] flex justify-end items-center  h-[30px] ">
            <Link href={"https://www.onetrust.com/products/cookie-consent/"}>
              <Image
                src={powered_by_logo}
                alt="powered by logo"
                width={136}
                height={16}
                className="mr-6"
              />
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default CookiesModel;
