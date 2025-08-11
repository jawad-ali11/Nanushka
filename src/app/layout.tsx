import type { Metadata } from "next";
import "./global.css";
import Announcements from "../components/homepage/Announcements";
import Navbar from "../components/homepage/Navbar";
import Footer from "../components/homepage/Footer";
import {
  AnnouncementEntry,
  AnnouncementSkeleton,
  FooterEntry,
  FooterSkeleton,
  NavbarTabsEntry,
  NavbarTabsSkeleton,
} from "../types/contentful";
import client from "@/contentful";

export const metadata: Metadata = {
  title: "nanushka.com",
  description: "A Next.js app for anuska.com",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const announceRes = await client.getEntries<AnnouncementSkeleton>({
    content_type: "announcements",
  });

  const navRes = await client.getEntries<NavbarTabsSkeleton>({
    content_type: "headerMenu",
  });
  const footerRes = await client.getEntries<FooterSkeleton>({
    content_type: "footer",
    include: 3,
  });
  return (
    <html lang="en">
      <body className="">
        <Announcements title={announceRes.items as AnnouncementEntry[]} />
        <Navbar mainTabs={navRes.items as NavbarTabsEntry[]} />
        <main className="">{children}</main>
        <Footer data={footerRes.items as FooterEntry[]} />
      </body>
    </html>
  );
}
