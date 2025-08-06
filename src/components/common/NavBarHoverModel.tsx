import React from "react";
import { motion } from "framer-motion";
import { women } from "@/src/constants/navBarTabsData";

type Props = {
  hoveredTab: string;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
};
const NavBarHoverModel = ({
  hoveredTab,
  onMouseEnter,
  onMouseLeave,
}: Props) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.1, ease: "easeOut" }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="h-80   w-screen bg-white  absolute "
    >
      {hoveredTab === "Women" && (
        <div className="mx-3 lgPlus:mx-4 pt-5">
          <p className="text-[#1e1e20] text-[11px] mb-[10px]">
            {women.heading}
          </p>
          {women.subHeadings.map((val, ind) => (
            <p key={ind} className="text-[#1e1e20] text-[11px] hover:underline underline-offset-2 cursor-pointer py-1">{val.value}</p>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default NavBarHoverModel;
