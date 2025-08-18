import React from "react";
import { motion } from "framer-motion";
import {
  cosmos,
  men,
  navBarHoverImages,
  women,
} from "@/src/constants/navBarTabsData";
import Link from "next/link";
import Image from "next/image";

type Props = {
  hoveredTab: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  setHoveredValue: React.Dispatch<React.SetStateAction<string | null>>;
};
const NavBarHoverModel = ({
  hoveredTab,
  onMouseEnter,
  setHoveredValue,
  onMouseLeave,
}: //  setHoveredValue
Props) => {
  let dataForTab;
  let imageSrc;
  if (hoveredTab === "Women") {
    dataForTab = women;
    imageSrc = navBarHoverImages[0];
  } else if (hoveredTab === "Men") {
    dataForTab = men;
    imageSrc = navBarHoverImages[1];
  } else if (hoveredTab === "Our Cosmos") {
    dataForTab = cosmos;
    imageSrc = navBarHoverImages[2];
  }
  return (
    <div className="inset-0  bg-black  fixed   top-[73px]  bg-opacity-50">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className=" pb-14   w-screen bg-white  absolute "
      >
        <div className="mx-3 lgPlus:mx-6 pr-3 pt-8 flex justify-between ">
          <div className="grid grid-cols-3 ">
            {dataForTab?.map((section, sectionIndex) => (
              <div key={sectionIndex}>
                {/* Section Heading */}
                <p className="text-[#1e1e20] font-light text-[11px] mb-[10px]">
                  {section.heading}
                </p>

                {/* Split subheadings into 2 columns */}
                <div className="grid grid-cols-2  w-[260px]">
                  {/* Column 1 */}
                  <div>
                    {section.subHeadings.slice(0, 9).map((val, ind) => {
                      const hasContent = val.slug && val.slug.trim() !== "";

                      return (
                        <div key={`sec${sectionIndex}-col1-${ind}`}>
                          {hasContent ? (
                            <Link
                              href={`/collections${val.slug}`}
                              onClick={() => setHoveredValue(null)}
                            >
                              <p className="text-[#1e1e20] font-light text-[11px] hover:underline underline-offset-2 cursor-pointer py-[5px]">
                                {val.value}
                              </p>
                            </Link>
                          ) : (
                            <p
                              onClick={() => setHoveredValue(null)}
                              className="text-[#1e1e20] font-light text-[11px] hover:underline underline-offset-2  py-[5px]"
                            >
                              {val.value}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Column 2 */}
                  <div>
                    {section.subHeadings.slice(9).map((val, ind) => {
                      const hasContent = val.slug && val.slug.trim() !== "";

                      return (
                        <div key={`sec${sectionIndex}-col1-${ind}`}>
                          {hasContent ? (
                            <Link
                              href={`/collections${val.slug}`}
                              onClick={() => setHoveredValue(null)}
                            >
                              <p className="text-[#1e1e20] font-light text-[11px] hover:underline underline-offset-2 cursor-pointer py-[5px]">
                                {val.value}
                              </p>
                            </Link>
                          ) : (
                            <p
                              onClick={() => setHoveredValue(null)}
                              className="text-[#1e1e20] font-light text-[11px] hover:underline underline-offset-2  py-[5px]"
                            >
                              {val.value}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div>
            <Image
              src={imageSrc ? imageSrc : ""}
              width={403}
              height={258}
              alt="image"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default NavBarHoverModel;
