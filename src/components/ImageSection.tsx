import React from 'react'
import { ProductCardEntry, ProductCardFields } from '../types/contentful'
import Image from 'next/image';
 
type ProductImage = {
  fields?: {
    file?: { url?: string };
  };
};

type ProductFields = {
  productImage?: ProductImage;
  image2?: ProductImage;
  image3?: ProductImage;
  productTitle: string;
  productPrice: string | number;
  productDescription: string;
  slug: string;
};


interface Props {
  productData: ProductFields;
}
const ImageSection = ({productData}:Props) => {
     console.log("productData", productData);
    const images = [
        productData.productImage?.fields?.file?.url
          ? "https:" + productData.productImage.fields.file.url
          : null,
        productData.image2?.fields?.file?.url
          ? "https:" + productData.image2.fields.file.url
          : null,
        productData.image3?.fields?.file?.url
          ? "https:" + productData.image3.fields.file.url
          : null,
      ].filter((url): url is string => Boolean(url));
  return (
    <div>
        <div>
                {images.map((img, i) => (
                         <Image
                           key={i}
                           src={img}
                           alt={" Product Image " + (i + 1)}
                           width={353}
                           height={446}
                           className={` `}
                         />
                       ))}
        </div>
    </div>
  )
}

export default ImageSection
