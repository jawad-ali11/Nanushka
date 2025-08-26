"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, easeOut, motion } from "framer-motion";
import Image from "next/image";
import { AnnouncementEntry } from "@/src/types/contentful";

type Props = {
  title: AnnouncementEntry[];
};

const Announcements = ({ title }: Props) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  //  console.log("new data ",title[0].icon.fields.file);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % title.length);
    }, 4000);

    return () => clearInterval(interval);
  });

  const announceField = title[currentIndex].fields.title;
  const announce =
    typeof announceField === "string"
      ? announceField
      : typeof announceField === "object" && announceField !== null
      ? announceField["en-US"] || Object.values(announceField)[0]
      : "";
  const { id: elementId } = title[currentIndex].sys;

  const icon = title[currentIndex].fields.icon;
  const hasIcon =
    icon &&
    typeof icon === "object" &&
    "fields" in icon &&
    icon.fields &&
    typeof (icon.fields as { file?: { url?: string } }).file === "object" &&
    (icon.fields as { file?: { url?: string } }).file &&
    (icon.fields as { file?: { url?: string } }).file !== undefined &&
    "url" in (icon.fields as { file?: { url?: string } }).file!
      ? ((icon.fields as { file?: { url?: string } }).file as { url?: string })
          .url
      : undefined;

  const imageUrl = hasIcon ? "https:" + hasIcon : "";
  //  console.log("image url is ===", hasIcon);
  return (
    <div
      className={`bg-[#1e1e20] group  ${
        hasIcon ? "cursor-pointer hover:bg-opacity-95 " : ""
      }`}
    >
      <div className="max-w-[1440px] mx-auto py-[5.5px] lgPlus:py-[4.5px]    ">
        <AnimatePresence mode="wait">
          <motion.div
            key={elementId}
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.4 }}
            transition={{ duration: 0.3, ease: easeOut }}
            className="flex justify-center items-center gap-1 px-2 "
          >
            <p className="text-[8px] sm:text-[10px]  text-white font-medium">
              {announce}
            </p>
            {hasIcon && (
              <Image
                src={imageUrl}
                width={12}
                height={10}
                alt="right arrow"
                className={`invert transition-transform duration-200 ease-out transform group-hover:scale-x-110 origin-left `}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Announcements;
