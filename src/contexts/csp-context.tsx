"use client";

import { createContext, useContext } from "react";

interface CSPContextType {
  nonce: string;
}
interface CspProviderProps {
  children: React.ReactNode;
  nonce: string;
}

const CSPContext = createContext<CSPContextType>({ nonce: "" });

export const CspProvider = ({ children, nonce }: CspProviderProps) => {
  return (
    <CSPContext.Provider value={{ nonce }}>{children}</CSPContext.Provider>
  );
};

export const useCSP = () => {
  return useContext(CSPContext);
};
