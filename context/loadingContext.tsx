
"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useState, ReactNode, useEffect } from "react";

interface LoadingContextProps {
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const LoadingContext = createContext<LoadingContextProps | undefined>(undefined);

export const LoadingProvider = ({ children }: { children: ReactNode }) => {
  const [isLoading, setIsLoading] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
      // Whenever path changes, turn off loading
      setIsLoading(false);
  
      // Also stop loading when user navigates via browser Back/Forward
      const handlePopState = () => {
        setIsLoading(false);
      };
  
      window.addEventListener("popstate", handlePopState);
  
      return () => {
        window.removeEventListener("popstate", handlePopState);
      };
    }, [pathname, setIsLoading]);

  return (
    <LoadingContext.Provider value={{ isLoading, setIsLoading }}>
      {children}
    </LoadingContext.Provider>
  );
};

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) throw new Error("useLoading must be used within LoadingProvider");
  return context;
};
