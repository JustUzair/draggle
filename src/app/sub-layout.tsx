"use client";
import React from "react";
import { ThemeProvider } from "@/providers/theme-provider";
import { DM_Sans } from "next/font/google";
import ModalProvider from "@/providers/modal-provider";
import { Toaster } from "@/components/ui/toaster";

import { Toaster as SonnerToaster } from "@/components/ui/sonner";
const font = DM_Sans({ subsets: ["latin"] });
const SubLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={font.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <ModalProvider>
            {children}
            <Toaster />
            <SonnerToaster position="bottom-center" />
          </ModalProvider>
        </ThemeProvider>
      </body>
    </html>
  );
};

export default SubLayout;
