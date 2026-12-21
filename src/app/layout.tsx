import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { profile } from "@/data/profile";
import { base, siteUrl } from "@/lib/site";
import Navigation from "@/components/layout/Navigation";
import "./globals.css";
import "./motion.css";
import { MotionRoot } from "@/components/animations/MotionRoot";
const title = profile.name + " — " + profile.title;
const image = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: title + ", " + profile.location,
};
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: title, template: "%s · " + profile.name },
  description: profile.about,
  authors: [{ name: profile.name, url: profile.github }],
  openGraph: {
    type: "website",
    siteName: profile.name,
    title,
    description: profile.about,
    url: "/",
    locale: "en",
    images: [image],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.about,
    images: [image],
  },
};
export const viewport: Viewport = {
  themeColor: "#0d1015",
  colorScheme: "dark",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.className} suppressHydrationWarning>
      <body id="top">
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(location.pathname.replace(/\\/$/,'')==='${base}'&&!location.hash&&!sessionStorage.getItem('mhs-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){sessionStorage.setItem('mhs-intro','1');document.documentElement.dataset.intro='';setTimeout(()=>delete document.documentElement.dataset.intro,2500)}}catch{}`,
          }}
        />
        <a className="skip" href="#content">
          Skip to content
        </a>
        <div className="intro" aria-hidden="true">
          <div className="logo">
            MHS<span>.</span>
          </div>
        </div>
        <Navigation />
        {children}
        <MotionRoot />
      </body>
    </html>
  );
}
