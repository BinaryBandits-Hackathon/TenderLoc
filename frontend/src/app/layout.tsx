import type { Metadata, Viewport } from "next";
import { Hind_Siliguri } from "next/font/google";
import { SettingsProvider } from "@/lib/settings";
import "./globals.css";

const hind = Hind_Siliguri({
  variable: "--font-hind",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "TenderLoc · টেন্ডারলক",
  description:
    "Check your e-GP tender papers before you submit. টেন্ডার জমার আগে কাগজপত্র যাচাই করুন।",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#006a4e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bn" className={`${hind.variable} h-full antialiased`}>
      <body className="min-h-full">
        <SettingsProvider>{children}</SettingsProvider>
      </body>
    </html>
  );
}
