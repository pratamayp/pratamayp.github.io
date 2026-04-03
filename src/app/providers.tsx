"use client";

import { ReactNode } from "react";

import { CspProvider } from "@/contexts/csp-context";

interface ProvidersProps {
  children: ReactNode;
  nonce: string;
}

export default function Providers({ children, nonce }: ProvidersProps) {
  return <CspProvider nonce={nonce}>{children}</CspProvider>;
}
