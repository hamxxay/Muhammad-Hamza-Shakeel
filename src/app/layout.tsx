import { GeistSans } from "geist/font/sans";
import { profile } from "@/data/profile";
import Navigation from "@/components/layout/Navigation";
import "./globals.css";
export const metadata = {
  title: profile.name + " — " + profile.title,
  description: profile.about,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.className}>
      <body id="top">
        <Navigation />
        {children}
      </body>
    </html>
  );
}
