import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dermaveda | Expert Skin & Hair Care",
  description: "Advanced dermatological treatments and trichology in Dombivli.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Manual Google Font Loading to bypass Turbopack error */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,700;1,700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased text-slate-900 font-sans">
        {children}
      </body>
    </html>
  );
}