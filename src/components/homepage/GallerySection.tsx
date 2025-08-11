/* eslint-disable @typescript-eslint/no-explicit-any */
import { GalleryEntry } from "@/src/types/contentful";
import Image from "next/image";
import Link from "next/link";
import React from "react";
type Props = {
  images: GalleryEntry[];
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
            <Link href={"/collections/" + image.fields.slug} key={ind}>
              <div className="cursor-pointer">
                <Image
                  src={
                    typeof image.fields?.galleryImage?.fields === "object" &&
                    typeof (image.fields.galleryImage.fields as any)?.file
                      ?.url === "string"
                      ? "https:" +
                        (image.fields.galleryImage.fields as any).file.url
                      : ""
                  }
                  alt={"Gallery image"}
                  width={352}
                  height={400}
                  className="lgPlus:w-auto lgPlus:h-auto h-auto w-auto md:w-[534px] md:h-[667px] "
                />
                <p
                  key={ind}
                  className="text-xs -mt-10 pl-3 pb-6 text-[#1D1D1F]"
                >
                  {typeof image.fields.title === "string"
                    ? image.fields.title
                    : ""}
                </p>
              </div>
            </Link>
          ))}
      </div>

      <div className="flex flex-col justify-center lgPlus:flex-row ">
        {images
          .slice(0, 2)
          .reverse()
          .map((image, ind) => (
            <Link href={"/collections/" + image.fields.slug} key={ind}>
              <div className="cursor-pointer ">
                <Image
                  src={
                    image.fields?.galleryImage &&
                    typeof image.fields.galleryImage === "object" &&
                    image.fields.galleryImage.fields &&
                    typeof (image.fields.galleryImage.fields as any).file
                      ?.url === "string"
                      ? "https:" +
                        (image.fields.galleryImage.fields as any).file.url
                      : ""
                  }
                  alt={
                    typeof (image.fields.galleryImage?.fields as any)?.file
                      ?.fileName === "string"
                      ? (image.fields.galleryImage.fields as any).file.fileName
                      : "Gallery image"
                  }
                  width={720}
                  height={400}
                  className="lgPlus:w-[720px] lgPlus:h-[500px] w-full h-[684px]"
                />
                <div className="-mt-12 text-white pl-6 pb-6">
                  <p>
                    {typeof image.fields.title === "string"
                      ? image.fields.title
                      : ""}
                  </p>
                </div>
              </div>
            </Link>
          ))}
      </div>
    </div>
  );
};

export default GallerySection;
