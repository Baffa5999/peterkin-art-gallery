import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Peterkin Art — A World of Art, Open to Everyone",
  description: "Discover the world of Peterkin Art. An evolving collection of paintings, portraits, abstract works and visual stories.",
  metadataBase: new URL("https://peterkin-art-gallery.vercel.app"),
  openGraph: {
    title: "Peterkin Art",
    description: "A world of art, open to everyone.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}