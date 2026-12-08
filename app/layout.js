import { Geist, Geist_Mono, Zalando_Sans_Expanded } from "next/font/google";
import { GoogleTagManager } from '@next/third-parties/google'; // <--- 1. Imported here
import FloatingActions from "./components/FloatingActions";
import FloatingApplyButton from "./components/FloatingApplyButton";
import EnquiryModal from "./components/EnquiryModal";
import SmoothScroll from "./components/SmoothScroll";
import NewNav from "./components/NavBars/NewNav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});


const zalaSans = Geist({
  variable: "--font-zala-sans",
  subsets: ["latin"],
});


const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "NPS Singanayakanahalli - Bangalore’s Leading CBSE School",
  description:
    "NPS Singanayakanahalli, North-Bangalore's leading co-ed CBSE school, is nestled in a peaceful two-acre campus with modern facilities and experienced teachers nurturing holistic student growth.",
  icons: {
    icon: "/favicon.ico", // main favicon (32×32)
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png", // 180×180 for iOS
    other: [
      {
        rel: "icon",
        url: "/android-chrome-192x192.png",
      },
      {
        rel: "icon",
        url: "/android-chrome-512x512.png",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* 2. Added the component here with your ID */}
      <GoogleTagManager gtmId="GTM-PK3GZ5Z6" />
      
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${zalaSans.variable} antialiased`}
      >
        <NewNav />
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <FloatingActions />
        <EnquiryModal />
        <FloatingApplyButton />
      </body>
    </html>
  );
}