import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "./sections/Navbar";
import Footer from "./sections/Footer";
import WhatsAppBtn from "./components/WhatsAppBtn";
import ScrollToTop from "./components/ScrollToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Alliance Bodyshop | Car Repair Services UK",
  description:
    "Professional car repair, accident repair, bodywork, and maintenance services in the UK.",
  keywords:
    "car repair UK, accident repair, bodyshop, car service, vehicle repair",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-black">
        {/* Global Components */}
        <ScrollToTop />
        <Navbar />

        {/* Page Content */}
        <main className="flex-1">{children}</main>

        {/* Floating WhatsApp Button */}
        <Footer />
        <WhatsAppBtn />
      </body>
    </html>
  );
}
