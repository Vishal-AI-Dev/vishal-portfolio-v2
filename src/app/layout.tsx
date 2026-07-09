import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Vishal S — AI Software Engineer",
  description:
    "Full-stack AI engineer specializing in automation pipelines, computer vision, and scalable web systems. Based in Coimbatore, India.",
  openGraph: {
    title: "Vishal S — AI Software Engineer",
    description:
      "Full-stack AI engineer specializing in automation pipelines, computer vision, and scalable web systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      style={{ backgroundColor: "#080808" }}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.34.0/dist/tabler-icons.min.css"
        />
      </head>
      <body
        className="min-h-full flex flex-col"
        style={{ backgroundColor: "#080808", color: "#EDEDED" }}
      >
        {children}
      </body>
    </html>
  );
}
