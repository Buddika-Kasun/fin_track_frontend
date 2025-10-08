/*
"use client";

import { useLoading } from "@/context/loadingContext";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export const PageLoader = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/30 z-50">
      <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
};

// Wrapper to handle page transitions
export const PageTransitionWrapper = ({ children }: { children: React.ReactNode }) => {
  const { isLoading, setIsLoading } = useLoading();
  const pathname = usePathname();

  useEffect(() => {
    setIsLoading(true); // start loading
    const timer = setTimeout(() => setIsLoading(false), 200); // stop after 200ms
    return () => clearTimeout(timer);
  }, [pathname, setIsLoading]);

  return (
    <>
      {isLoading && <PageLoader />}
      {children}
    </>
  );
};
*/

"use client";

import { useLoading } from "@/context/loadingContext";

export default function PageLoader() {
  const { isLoading } = useLoading();

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}
