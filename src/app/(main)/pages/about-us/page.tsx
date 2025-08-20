import client from "@/contentful";
import Index from "@/src/components/About/Index";
import {  AboutPageSkeleton } from "@/src/types/contentful";
import React from "react";

export default async function About() {
  const res = await client.getEntries<AboutPageSkeleton>({
    content_type: "aboutusPage",
  });
  return (
    <div>
      <Index data={res.items} />
    </div>
  );
}
