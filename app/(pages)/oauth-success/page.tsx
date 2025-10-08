"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Cookies from "js-cookie";
import { toast } from "@/lib/utils";
import { useNavigate } from "@/hooks/useNavigate";
import Loader from "@/components/loader";
//import { PageLoader } from "@/components/pageLoader";

export default function OAuthSuccessPage() {

  const { navigate } = useNavigate();
  const params = useSearchParams();
  const toastShown = useRef(false); // Prevents double toast

  useEffect(() => {
    if (toastShown.current) return; // Block reruns
    toastShown.current = true;

    const handleGoogleLogin = async () => {
      try {
        const accessToken = params.get("access_token");
        const refreshToken = params.get("refresh_token");

        if (accessToken && refreshToken) {
          // Save tokens
          localStorage.setItem("accessToken", accessToken);
          localStorage.setItem("refreshToken", refreshToken);
          Cookies.set("accessToken", accessToken, {
            path: "/",
            expires: 1, // 1 day
          });

          toast.success("Logged in with Google successfully!");

          // Small delay for smoother UX
          setTimeout(() => {
            navigate("/dashboard");
          }, 500);
        } else {
          toast.error("Google login failed or missing tokens.");
          navigate("/login");
        }
      } catch {
        toast.error("Something went wrong during Google login.");
        navigate("/login");
      } 
    };

    handleGoogleLogin();
  }, [params, navigate]);

  return (
    <>
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
        <p className="text-lg font-semibold text-gray-700 dark:text-gray-300 pt-40">
          Finishing Google login...
        </p>
      </div>
    </>
  );
}
