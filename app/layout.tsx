import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/navbar/Navbar";
import Script from "next/script";
import LoginModal from "./components/modals/LoginModal";
import SignupModal from "./components/modals/SignupModal";
/* import Modal from "./components/modals/Modal"; */

import AddPropertyModal from "./components/modals/AddPropertyModal";

const inter = Inter({ subsets: ["latin"] });

// Metadata for DjangoBnb
export const metadata = {
  title: "DjangoBnb | Perfect Stay",
  description: "Book unique homes and experiences with DjangoBnb",
  keywords: "airbnb, vacation rental, hotel, property, DjangoBnb",
  authors: [{ name: "DjangoBnb Team", url: "https://djangobnb.com" }],
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = (
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, quia?</p>
  );
  return (
    <html lang="en">
      <head>
        {/* Any extra <link> tags can go here */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="preload"
          href="/_next/static/media/e4af272ccee01ff0-s.p.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className={inter.className}>
        {/* Load Font Awesome Kit */}
        <Script
          src="https://kit.fontawesome.com/44dbf25b5c.js"
          crossOrigin="anonymous"
          strategy="beforeInteractive" // loads before React renders
        />

        {/* Navbar */}
        <Navbar />
        <div className="pt-[120px]">{children}</div>

        {/* <Modal
             label="The title"
             isOpen={true}
             content={content}
          /> */}

        <LoginModal />
        <SignupModal />
        <AddPropertyModal />
      </body>
    </html>
  );
}
