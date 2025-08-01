import type { Metadata } from "next";
import "./global.css";

export const metadata: Metadata = {
  title: "anushka.com",
  description: "A Next.js app for anuska.com",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className=""
      >
       
        <div className="">{children}</div>
        
      </body>
    </html>
  );
}
