import { PT_Serif } from "next/font/google";
import "./global.css";
import { Providers } from "../../(main)/providers";
const ptSerif = PT_Serif({
  subsets: ["latin"],
  weight: ["400", "700"], // normal + bold
});
export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={ptSerif.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
