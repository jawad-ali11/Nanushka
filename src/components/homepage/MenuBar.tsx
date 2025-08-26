import Image from "next/image";
import React, { useEffect, useState } from "react";
import cancell from "../../assets/cancell.svg";
import rightArrow from "../../assets/rightArrow.svg";

import { motion, AnimatePresence } from "framer-motion";
import { NavbarTabsEntry } from "@/src/types/contentful";
import Link from "next/link";
import SubTabsForSmallScreens from "./SubTabsForSmallScreens";

type Props = {
  setOpenSideBar: React.Dispatch<React.SetStateAction<boolean>>;
  data: NavbarTabsEntry[];
};
const MenuBar = ({ setOpenSideBar, data }: Props) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);
  const [activeTabIndex, setActiveTabIndex] = useState<number | null>(null);
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-40 z-40"
        onClick={() => setOpenSideBar(false)}
      >
        <motion.div
          initial={{ x: -600, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -600, opacity: 0 }}
          transition={{ type: "tween", duration: 0.3 }}
          className="relative px-4 pt-4 h-screen overflow-hidden w-[500px] bg-white"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-end">
            <button onClick={() => setOpenSideBar(false)}>
              <Image src={cancell} alt="cancel" width={12} height={12} />
            </button>
          </div>
          <div className="pt-6">
            {data.map((tab, ind) => {
              const isFirst = ind === 0 && tab.fields.slug;

              return (
                <div
                  key={ind}
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => setActiveTabIndex(ind)}
                >
                  {isFirst ? (
                    <Link
                      href={`/collections/${tab.fields.slug}`}
                      onClick={() => setOpenSideBar(false)}
                    >
                      <p className="text-base text-black  font-light py-4 ">
                        {typeof tab.fields.mainTab === "string"
                          ? tab.fields.mainTab
                          : ""}
                      </p>
                    </Link>
                  ) : (
                    <p className="text-base text-black  font-light py-4 ">
                      {typeof tab.fields.mainTab === "string"
                        ? tab.fields.mainTab
                        : ""}
                    </p>
                  )}

                  <Image
                    src={rightArrow}
                    alt="right arrow"
                    width={6}
                    height={10}
                    className={`${
                      typeof tab.fields?.mainTab === "string" &&
                      tab.fields.mainTab === "New In"
                        ? "hidden"
                        : "block"
                    }`}
                  />
                </div>
              );
            })}
          </div>
          {activeTabIndex !== null && activeTabIndex !== 0 && (
            <SubTabsForSmallScreens closeMainSidebar={setOpenSideBar} setActiveTabIndex={setActiveTabIndex} activeTabIndex={activeTabIndex} data={data}  />
          )}

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default MenuBar;
