import client from "@/contentful";
import {
  BannerEntry,
  BannerSkeleton,
  GalleryEntry,
  GallerySkeleton,
} from "../types/contentful";
import Hero from "../components/homepage/Hero";
import GallerySection from "../components/homepage/GallerySection";

export default async function Home() {
  

 

  const bannerRes = await client.getEntries<BannerSkeleton>({
    content_type: "banner",
  });

  const galleryRes = await client.getEntries<GallerySkeleton>({
    content_type: "gallery",
    include: 1,
  });

 

  // console.log("footer res", bannerRes.items);

  return (
    <div>
      <Hero banner={bannerRes.items as BannerEntry[]} />
      <GallerySection images={galleryRes.items.map((item) => item.fields)} />
    </div>
  );
}
