import React from "react";
import { motion } from "framer-motion";
import { cosmos, men, navBarHoverImages, women } from "@/src/constants/navBarTabsData";
import Link from "next/link";
import Image from "next/image";

type Props = {
  hoveredTab: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  // setHoveredValue: (view: boolean) => void;
};
const NavBarHoverModel = ({
  hoveredTab,
  onMouseEnter,
  onMouseLeave,
//  setHoveredValue
}: Props) => {
  let dataForTab;
  let imageSrc;
  if (hoveredTab === "Women") {
    dataForTab = women;
    imageSrc = navBarHoverImages[0]

  } else if (hoveredTab === "Men") {
     dataForTab = men;
      imageSrc = navBarHoverImages[1];
  }
  else if(hoveredTab === "Our Cosmos") {
    dataForTab = cosmos;
    imageSrc = navBarHoverImages[2];
  }
  return (
    <div className="inset-0  bg-black  fixed   top-[84px]  bg-opacity-50">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0}}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className=" pb-10   w-screen bg-white  absolute "
      >
        <div className="mx-3 lgPlus:mx-4 pr-3 pt-10 flex justify-between ">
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
                    {section.subHeadings.slice(0, 9).map(
                      (val, ind) =>
                        val.value && (
                          <Link
                            href={`/collections${val.slug}`}
                            key={`sec${sectionIndex}-col1-${ind}`}
                            //  onClick={() => setHoveredValue(false)}
                          >
                            <p className="text-[#1e1e20] font-light text-[11px] hover:underline underline-offset-2 cursor-pointer py-[5px]">
                              {val.value}
                            </p>
                          </Link>
                        )
                    )}
                  </div>

                  {/* Column 2 */}
                  <div>
                    {section.subHeadings.slice(9).map(
                      (val, ind) =>
                        val.value && (
                          <Link
                            href={`/collections${val.slug}`}
                            key={`sec${sectionIndex}-col2-${ind}`}
                          >
                            <p className="text-[#1e1e20] font-light text-[11px] hover:underline underline-offset-2 cursor-pointer py-[5px]">
                              {val.value}
                            </p>
                          </Link>
                        )
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div >
            <Image
              src={imageSrc? imageSrc : ""}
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
