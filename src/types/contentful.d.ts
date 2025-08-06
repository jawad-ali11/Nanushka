import { Document } from "@contentful/rich-text-types";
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
  bannerImage: Asset<"without-locales">;
}
export type BannerSkeleton = EntrySkeletonType<Banner>;
export type BannerEntry = Entry<BannerSkeleton>;

type Gallery = {
  fields: {
    title?: string;
    galleryImage?: {
      fields?: {
        file?: {
          url?: string;
          fileName?: string;
        };
      };
    };
  };
};
export type GallerySkeleton = EntrySkeletonType<Gallery>;
export type GalleryEntry = Entry<GallerySkeleton>;

export interface Footer {
  refrence: SectionEntry[];
}

export type FooterSkeleton = EntrySkeletonType<Footer>;
export type FooterEntry = Entry<FooterSkeleton>;

export interface Section {
  heading: string;
  subTabs: Document;
}

export type SectionSkeleton = EntrySkeletonType<Section>;
export type SectionEntry = Entry<SectionSkeleton>;
