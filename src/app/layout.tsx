import type { Metadata } from "next";

import "./globals.css";

import SubLayout from "./sub-layout";

export const metadata: Metadata = {
  title: "draggle",
  description: "Empowering Creativity, One Click at a Time",
  icons: ["/draggle-logo.png"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SubLayout>{children}</SubLayout>;
}
