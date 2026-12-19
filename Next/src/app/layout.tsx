import type { Metadata } from "next";
import appConfig from "../../../borealis.json";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:" + appConfig.next.port),
  title: {
    default: "Borealis",
    template: "Borealis | %s",
  },
  description: "Self hosted media platform",
  applicationName: "Borealis",
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Borealis",
    description: "Self hosted media platform",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Borealis" }],
  },
  twitter: {
    card: "summary",
    title: "Borealis",
    description: "Self hosted media platform",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
