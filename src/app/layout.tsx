import { GeistSans } from "geist/font/sans";
import { profile } from "@/data/profile";
import Navigation from "@/components/layout/Navigation";
import "./globals.css";
import "./motion.css";
import { MotionRoot } from "@/components/animations/MotionRoot";
export const metadata = {
  title: profile.name + " — " + profile.title,
  description: profile.about,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.className} suppressHydrationWarning>
      <body id="top">
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(location.pathname==='/'&&!location.hash&&!sessionStorage.getItem('mhs-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){sessionStorage.setItem('mhs-intro','1');document.documentElement.dataset.intro='';setTimeout(()=>delete document.documentElement.dataset.intro,2500)}}catch{}`,
          }}
        />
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
