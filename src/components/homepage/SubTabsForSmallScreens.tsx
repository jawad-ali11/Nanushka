import React, { useState } from "react";
import rightArrow from "../../assets/rightArrow.svg";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { NavbarTabsEntry } from "@/src/types/contentful";
import { women, men, cosmos } from "@/src/constants/navBarTabsData";
import Link from "next/link";

type Props = {
  activeTabIndex: number | null;
  data: NavbarTabsEntry[];
  setActiveTabIndex: React.Dispatch<React.SetStateAction<number | null>>;
  closeMainSidebar: React.Dispatch<React.SetStateAction<boolean>>;
};

const SubTabsForSmallScreens = ({
  activeTabIndex,
  data,
  setActiveTabIndex,
  closeMainSidebar,
}: Props) => {
  const allData = [women, men, cosmos];
  const [isClosing, setIsClosing] = useState(false);
  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setActiveTabIndex(null);
      setIsClosing(false);
    }, 300);
  };
  const show = activeTabIndex !== null && activeTabIndex !== 0 && !isClosing;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ x: 550, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 550, opacity: 0 }}
          transition={{ type: "tween", duration: 0.3 }}
          className="absolute right-2 top-9  h-screen w-full bg-white z-50 overflow-y-scroll"
        >
          <div className="p-6">
            <div
              className="flex  items-center gap-2 cursor-pointer"
              onClick={handleClose}
            >
              <Image
                src={rightArrow}
                alt="right arrow"
                width={6}
                height={10}
                className="rotate-180"
              />
              <h2 className=" font-light">
                {typeof data[activeTabIndex].fields.mainTab === "string"
                  ? data[activeTabIndex].fields.mainTab
                  : ""}
              </h2>
            </div>

            <div className="pt-[10px] pb-6">
              {allData[activeTabIndex - 1]?.map((item, ind) => (
                <div key={ind}>
                  <p className="font-light tracking-[0.352px] mt-6 pb-5" >
                    {item.heading}
                  </p>
                  {item.subHeadings.map((subItem, subInd) =>
                    subItem.value ? (
                      subItem.slug ? (
                        <Link href={`/collections/${subItem.slug}`} key={subInd} onClick={() => closeMainSidebar(false)}>
                          <p className="font-light text-[11px] tracking-[0.352px] pb-[9px]">
                            {subItem.value}
                          </p>
                        </Link>
                      ) : (
                        <p
                          key={subInd}
                          className="font-light text-[11px] tracking-[0.352px] pb-[9px]"
                        >
                          {subItem.value}
                        </p>
                      )
                    ) : null
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SubTabsForSmallScreens;
