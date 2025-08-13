"use client";
import React, { useEffect, useState } from "react";
import AboutHero from "./AboutHero";
import Header from "./Header";
import AnniversarySection from "./AnniversarySection";
import { AboutPageEntry } from "@/src/types/contentful";


interface Props {
  data: AboutPageEntry[];
}
export default function Index({ data }: Props) {
  const [hideNavbar, setHideNavbar] = useState<boolean>(false);
  const [top, setTop] = useState<string>("lgPlus:top-20 top-[70px]");
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight;
      const viewportHeight = window.innerHeight;

      if (scrollPosition + viewportHeight >= totalHeight - 10) {
        setHideNavbar(true);
      } else {
        setHideNavbar(false);
      }
      setTop(
        window.scrollY > 27
          ? "lgPlus:top-[70px] top-[45px]"
          : "lgPlus:top-20 top-[70px]"
      );
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div>
      <div
        className={`   ${top}  z-50 bg-white transition-transform duration-300 ${
          hideNavbar ? "-translate-y-full" : "translate-y-0 sticky"
        }`}
      >
        <Header />
      </div>
      <AboutHero data={data} />
      <AnniversarySection data={data} />
    </div>
  );
}
