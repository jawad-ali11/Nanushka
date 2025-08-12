"use client";
import React, { useState } from "react";
import cookiesImage from "../../assets/cookiesImage.png";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import cancellCookiesImage from "../../assets/cancellCookies.svg";
import CookiesModel from "../CookiesModel";
const Cookies = () => {
  const [showText, setShowText] = useState(false);
  const [toggleIcon, setToggleIcon] = useState(cookiesImage);
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="">
      <div
        className="fixed  bottom-[9px] left-[14px] z-20 flex gap-2 items-center "
        onMouseEnter={() => setShowText(true)}
        onMouseLeave={() => setShowText(false)}
      >
        <motion.button
          onClick={() => setIsOpen(true)}
          initial={{ rotateY: 0 , x: -50}}
          animate={{ rotateY: isOpen ? 180 : 0, x: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className={`bg-[#bbbbbc] rounded-full ${
            isOpen ? "hidden" : "block"
          } `}
        >
          <Image
            src={cookiesImage}
            alt="cookies image"
            width={30}
            height={30}
            className={`shadow-[0_4px_12px_0_rgba(0,0,0,0.2)] rounded-full  cursor-pointer`}
          />
        </motion.button>

        <motion.button
          onClick={() => setIsOpen(false)}
          initial={{ rotateY: 0 }}
          animate={{ rotateY: !isOpen ? 180 : 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className={`bg-[#bbbbbc] rounded-full  p-[2px] ${
            isOpen ? "block" : "hidden"
          } `}
        >
          <Image
            src={cancellCookiesImage}
            alt="cancell cookies image"
            width={30}
            height={30}
            className={`shadow-[0_4px_12px_0_rgba(0,0,0,0.2)] rounded-full h-6 w-6  cursor-pointer `}
          />
        </motion.button>

        <AnimatePresence>
          {showText && (
            <motion.p
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.3 }}
              className="relative     p-[3px]  shadow-[0_1em_2em_-0.5em_rgba(0,0,0,0.35)] text-[7.5px] min-w-[22.5px] rounded-[1.33px] text-white bg-[#333]
  before:content-[''] before:absolute before:left-[-3px] before:top-1/2 before:-translate-y-1/2
  before:border-y-[4px] before:border-y-transparent before:border-r-[4px] before:border-r-[#333]"
            >
              Cookies Settings
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {isOpen && <CookiesModel setIsOpen={setIsOpen} isOpen={isOpen}/>}
    </div>
  );
};

export default Cookies;
