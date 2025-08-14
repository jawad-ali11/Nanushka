"use client";
import AboutHero from "./AboutHero";
import AnniversarySection from "./AnniversarySection";
import { AboutPageEntry } from "@/src/types/contentful";
import LayoutAbout from "./layout";

interface Props {
  data: AboutPageEntry[];
}
export default function Index({ data }: Props) {
 
  return (
    <div>
      <LayoutAbout>
      <AboutHero data={data} />
      <AnniversarySection data={data} />
      </LayoutAbout>
    </div>
  );
}
