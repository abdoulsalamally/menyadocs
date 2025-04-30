import { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {
  ClerkProvider
} from '@clerk/nextjs'
import {Outfit} from "next/font/google";
import Provider from "./provider";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


const outfit = Outfit({
  subsets: ["latin"],
});

export const metadata = {
  title: "MenyaDocs",
  description: "Unleashing the power of documents with AI",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      
        <html lang="en">
          <body
            className={outfit.className}
          >
            <Provider>
            {children}
            <Toaster />
            </Provider>
          </body>
        </html>
      
    </ClerkProvider>
  );
}
