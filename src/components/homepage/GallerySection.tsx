import { Gallery } from "@/src/types/contentful";
import { p } from "framer-motion/client";
import Image from "next/image";
import React from "react";
type Props = {
  images: Gallery[];
};
const GallerySection = ({ images }: Props) => {
  // console.log("images of gkery in==", images[0].galleryImage.fields.file.url);
  return (
    <div className="bg-[#f1f1f1]">
      <div className="grid grid-cols-2  lgPlus:grid-cols-4  place-items-center   ">
        {images
          .slice(2, 6)
          .reverse()
          .map((image, ind) => (
            <div key={ind} className="">
              <Image
                src={"https:" + image.galleryImage.fields.file.url}
                alt={image.galleryImage.fields.file.fileName}
                width={352}
                height={400}
                className="lgPlus:w-auto lgPlus:h-auto h-auto w-auto md:w-[534px] md:h-[667px] "
              />
              <p key={ind} className="text-xs -mt-10 pl-3 pb-6 text-[#1D1D1F]">
                {image.title}
              </p>
            </div>
          ))}
      </div>

      <div className="flex flex-col lgPlus:flex-row ">
        {images
          .slice(0, 2)
          .reverse()
          .map((image, ind) => (
            <div key={ind}>
              <Image
                src={"https:" + image.galleryImage.fields.file.url}
                alt={image.galleryImage.fields.file.fileName}
                width={720}
                height={400}
                className="lgPlus:w-[720px] lgPlus:h-[500px] w-full h-[684px]"
              />
              <div className="-mt-12 text-white pl-6 pb-6">
                <p>{image.title}</p>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default GallerySection;
