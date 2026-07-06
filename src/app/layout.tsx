import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://notesverse.example"),
  title: {
    default: "NotesVerse | Premium Notes for NEB Students",
    template: "%s | NotesVerse",
  },
  description:
    "NotesVerse is a modern study platform for NEB students in Nepal, designed for calm reading, strong retention, and beautiful chapter navigation.",
  keywords: ["NEB notes", "Class 12 notes", "Class 11 notes", "Class 10 notes", "Class 9 notes", "study notes", "Nepal education"],
  openGraph: {
    title: "NotesVerse",
    description: "A premium reading experience for NEB students.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NotesVerse",
    description: "A premium reading experience for NEB students.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} data-theme="light">
      <body className="min-h-full bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
