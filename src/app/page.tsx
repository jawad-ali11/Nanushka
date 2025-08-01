import client from "@/contentful";
import Announcements from "../components/homepage/Announcements";
import {
  AnnouncementEntry,
  AnnouncementSkeleton,
  NavbarTabsEntry,
  NavbarTabsSkeleton,
} from "../types/contentful";
import Navbar from "../components/homepage/Navbar";

export default async function Home() {
  const announceRes = await client.getEntries<AnnouncementSkeleton>({
    content_type: "announcements",
  });

  const navRes = await client.getEntries<NavbarTabsSkeleton>({
    content_type: "headerMenu",
  });

  console.log(navRes.items);

  return (
    <div>
      <Announcements title={announceRes.items as AnnouncementEntry[]} />
      <Navbar mainTabs={navRes.items as NavbarTabsEntry[]} />
    </div>
  );
}
