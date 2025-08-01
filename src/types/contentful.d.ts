import { Entry, EntrySkeletonType } from "contentful";
interface AnnouncementFields {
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


interface NavbarTabs {
    fields:{
        mainTab: string
    };
    sys:{
        id: string
    }
}
export type NavbarTabsSkeleton = EntrySkeletonType<NavbarTabs>
export type NavbarTabsEntry = Entry<NavbarTabsSkeleton>;
