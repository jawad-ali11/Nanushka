import type { Metadata } from "next";
import "./global.css";
import Announcements from "../components/common/Announcements";
import Navbar from "../components/common/Navbar";
import {
  AnnouncementEntry,
  AnnouncementSkeleton,
  FooterEntry,
  FooterSkeleton,
  NavbarTabsEntry,
  NavbarTabsSkeleton,
} from "../types/contentful";
import client from "@/contentful";
import Footer from "../components/common/Footer";
import Cookies from "../components/common/Cookies";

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
        <div className="flex flex-col min-h-screen">
          <Navbar mainTabs={navRes.items as NavbarTabsEntry[]} />
          <main className="flex-1">{children}</main>
          <Footer data={footerRes.items as FooterEntry[]} />
        </div>
        <Cookies />
      </body>
    </html>
  );
}
