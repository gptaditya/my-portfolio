import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aditya Gupta | Java Backend & Full-Stack Developer",
  description: "Portfolio of Aditya Gupta, Java backend and full-stack developer.",
  icons: "/rocket.png",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
