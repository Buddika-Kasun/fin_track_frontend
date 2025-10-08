"use client";

import { usePathname } from "next/navigation";

export const useIsActive = () => {
  const pathname = usePathname();

  const isActive = (path: string, exact: boolean = true): boolean => {
    if (exact) return pathname === path;
    return pathname.startsWith(path);
  };

  return isActive;
};
