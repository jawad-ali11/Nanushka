import { Asset, Entry, EntrySkeletonType } from "contentful";

export interface AnnouncementFields {
  title: string;
  icon: {
    fields: {
      file: {
        url: string;
      };
    };
  };

  sys: {
    id: string;
  };
}
export type AnnouncementSkeleton = EntrySkeletonType<AnnouncementFields>;
export type AnnouncementEntry = Entry<AnnouncementSkeleton>;

export interface NavbarTabs {
  mainTab: string;
  slug: string;
}
export type NavbarTabsSkeleton = EntrySkeletonType<NavbarTabs>;
export type NavbarTabsEntry = Entry<NavbarTabsSkeleton>;

export interface ImageFile {
  url: string;
  fileName: string;
  contentType: string;
}

export interface AssetFields {
  file: ImageFile;
}
export interface Banner {
  title: string;
  slug: string;
  bannerImage: Asset<"without-locales">;
  bannerSmallScreen: Asset<"without-locales">;
}
export type BannerSkeleton = EntrySkeletonType<Banner>;
export type BannerEntry = Entry<BannerSkeleton>;

export interface Gallery {
  title: string;
  slug: string;

  galleryImage: {
    fields: {
      file: {
        fileName: string;
        url: string;
      };
    };
  };
}
export type GallerySkeleton = EntrySkeletonType<Gallery>;
export type GalleryEntry = Entry<GallerySkeleton>;

import { Entry, EntrySkeletonType } from "contentful";

export interface WomensShopAllFields {
  slug?: string;
  color?: string;
  size?: string;
  productType?: string;
  title?: string;
  featured?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  productCard?: ProductCard[];
}

export interface WomensShopAllSkeleton extends EntrySkeletonType {
  fields: WomensShopAllFields;
  contentTypeId: "womensShopAll";
}

export type PageData = Entry<WomensShopAllSkeleton>;

export interface ProductCardFields {
  productTitle: string; // Product Title
  productImage: Asset; // Product Image
  slug: string; // Slug
  productPrice: string; // Product Price
  productDescription: string; // Product Description
  productColor: string; // Product Color
  descriptionHeading: string; // Description Heading
  descriptionHeadingContent: string; // Description Heading Content
  materialsAndCareHeading: string; // Materials and Care Heading
  materialsAndCareHeadingContent: string; // Materials and Care Heading Content
  shippingAndDeliveryHeading: string; // Shipping & Delivery Heading
  shippingAndDeliveryContent: string; // Shipping & Delivery Content
  image2?: Asset; // Image 2 (optional)
  image3?: Asset; // Image 3 (optional)
}
export type ProductCardSkeleton = EntrySkeletonType<
  ProductCardFields,
  "productCard"
>;
export type ProductCardEntry = Entry<ProductCardSkeleton, undefined>;

export interface AboutPageFields {
  title: string;
  desc: string;
  heroImage: Asset["without-locales"],
  anniversaryHeading: string;
  anniversaryDescription: string;
}
export interface AboutPageSkeleton extends EntrySkeletonType {
  fields: AboutPageFields;
  contentTypeId: "aboutusPage";
}
export type AboutPageEntry = Entry<AboutPageSkeleton>;


export interface FooterSubTab {
  title: string;
  slug: string;
}

export interface FooterFields {
  title: string;
  subTabs: FooterSubTab[];
}

export type FooterSkeleton = EntrySkeletonType<FooterFields, "mainTabsFooter">;
export type FooterEntry = Entry<FooterSkeleton>;