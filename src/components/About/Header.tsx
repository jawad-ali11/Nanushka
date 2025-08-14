"use client";
import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const Header = () => {
  const router = useRouter();
  const pathname = usePathname()
  const tabs = [
    { label: "About us", slug: "/pages/about-us" },
    { label: "Giving back", slug: "/pages/giving-back" },
    { label: "Careers", slug: "/pages/career" },
  ];

  const [active, setActive] = useState<string>("");

   useEffect(() => {
    const matchedTab = tabs.find((tab) => tab.slug === pathname);
    if (matchedTab) {
      setActive(matchedTab.label);
    }
  }, []);

  const handleTabClick = (tab: { label: string; slug: string }) => {
    router.push(tab.slug); 
  };

  return (
    <div className="flex pl-3 md:pl-0 md:justify-center py-5  lgPlus:mt-[73px] border-t border-b">
      <div className="flex gap-6 text-[11px] text-[#1e1e20]">
        {tabs.map((tab) => (
          <button
            key={tab.label}
            onClick={() => handleTabClick(tab)}
            className={`cursor-pointer tracking-[0.352px] font-light ${
              active === tab.label ? "underline underline-offset-4" : ""
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Header;
