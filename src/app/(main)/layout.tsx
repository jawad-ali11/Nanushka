import type { Metadata } from "next";
import "./global.css";
import Announcements from "../../components/common/Announcements";
import Navbar from "../../components/common/Navbar";
import {
  AnnouncementEntry,
  AnnouncementSkeleton,
  NavbarTabsEntry,
  NavbarTabsSkeleton,
  FooterEntry,
  FooterSkeleton,
} from "../../types/contentful";
import client from "@/contentful";
import Footer from "../../components/common/Footer";
import Cookies from "../../components/common/Cookies";
import { Providers } from "./providers";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "nanushka.com",
  description: "A Next.js app for nanuska.com",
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
    content_type: "mainTabsFooter",
    include: 3,
  });

  return (
    <html lang="en">
      <body className="">
        <Providers>
          <Announcements title={announceRes.items as AnnouncementEntry[]} />
          <div className="flex flex-col min-h-screen">
            <Navbar mainTabs={navRes.items as NavbarTabsEntry[]} />
            <main className="flex-1">{children}</main>
            <Footer data={footerRes.items as FooterEntry[]} />
          </div>
          <Cookies />
          <Toaster position="top-right" reverseOrder={false} />
        </Providers>
      </body>
    </html>
  );
}
