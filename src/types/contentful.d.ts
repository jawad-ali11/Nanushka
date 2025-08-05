import { Document } from "@contentful/rich-text-types";
import { Entry, EntrySkeletonType } from "contentful";

export interface AnnouncementFields {
  fields: {
    title: string;
    icon: {
      fields: {
        file: {
          url: string;
        };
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
  fields: {
    mainTab: string;
  };
}
export type NavbarTabsSkeleton = EntrySkeletonType<NavbarTabs>;
export type NavbarTabsEntry = Entry<NavbarTabsSkeleton>;

export interface Banner {
  fields: {
    title: string;

    bannerImage: {
      fields: {
        file: {
          fileName: string;
          url: string;
        };
      };
    };
  };
}
export type BannerSkeleton = EntrySkeletonType<Banner>;
export type BannerEntry = Entry<BannerSkeleton>;

export interface Gallery {
  title: string;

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

