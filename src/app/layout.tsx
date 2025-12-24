import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";

export const metadata: Metadata = {
  title: "Innovox Software Solutions",
  description: "Building modern, scalable, future-ready digital products."
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* The 'cursor-none' class hides the default system cursor 
          so your custom Framer Motion cursor takes center stage.
      */}
      <body className="bg-[#030303] cursor-none antialiased">
        <Cursor />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}