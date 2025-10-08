"use client";

import { useRouter } from "next/navigation";
import { useLoading } from "@/context/loadingContext";

export const useNavigate = () => {
  const router = useRouter();
  const { setIsLoading } = useLoading();

  // Function to trigger navigation with loader
  const navigate = (path: string) => {
    setIsLoading(true);
    router.push(path);
  };

  return { navigate };
};
