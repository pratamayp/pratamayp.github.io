import "./globals.css";

import type { Metadata } from "next";
import { Lato } from "next/font/google";
import { headers } from "next/headers";

import { Toaster } from "@/components/ui/sonner";

import Providers from "./providers";

export const metadata: Metadata = {
  title: "Next Shadcn",
  description: "Basic dashboard with Next.js and Shadcn",
};

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Extract nonce from headers (set by middleware)
  const headersList = await headers();
  const nonce = headersList.get("x-nonce") || "";

  return (
    <html lang="en" className={`${lato.className}`} suppressHydrationWarning>
      <body className={"overflow-hidden"}>
        <Providers nonce={nonce}>
          <Toaster />
          {children}
        </Providers>
      </body>
    </html>
  );
}
