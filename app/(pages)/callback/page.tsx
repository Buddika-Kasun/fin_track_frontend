"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Cookies from "js-cookie";
import { toast } from "@/lib/utils";
import { useNavigate } from "@/hooks/useNavigate";
import Loader from "@/components/loader";

export default function CallbackPage() {
  const { navigate } = useNavigate();
  const params = useSearchParams();
  const toastShown = useRef(false);
  const [status, setStatus] = useState<string>("Processing...");

  useEffect(() => {
    if (toastShown.current) return;
    toastShown.current = true;

    const handleCallback = async () => {
      try {
        setStatus("Checking authentication response...");

        // Get all possible parameters
        const accessToken = params.get("access_token");
        const refreshToken = params.get("refresh_token");
        const expiresIn = params.get("expires_in");
        const error = params.get("error");
        const errorMessage = params.get("message");

        // SCENARIO 1: Error cases
        if (error || errorMessage) {
          setStatus("Authentication failed...");
          
          // Handle different error types
          if (errorMessage?.includes('already linked to a different Google account')) {
            toast.error("This email is already linked to a different Google account. Please use your original Google account.");
          } else if (errorMessage?.includes('already registered')) {
            toast.error("This email is already registered. Please login with your existing account.");
          } else if (errorMessage?.includes('email does not match')) {
            toast.error("Google account email does not match your account email.");
          } else {
            toast.error(errorMessage || "Authentication failed.");
          }
          
          setTimeout(() => {
            navigate("/login");
          }, 3000);
          return;
        }

        // SCENARIO 2: Success cases with tokens
        if (accessToken && refreshToken) {
          setStatus("Saving your session...");
          
          // Save tokens to storage
          localStorage.setItem("accessToken", accessToken);
          localStorage.setItem("refreshToken", refreshToken);
          if (expiresIn) {
            localStorage.setItem("expiresIn", expiresIn);
          }
          
          // Set cookie with proper expiration
          const cookieExpires = expiresIn 
            ? new Date(Date.now() + (Number(expiresIn) * 1000))
            : new Date(Date.now() + (7 * 24 * 60 * 60 * 1000)); // 7 days default
          
          Cookies.set("accessToken", accessToken, {
            path: "/",
            expires: cookieExpires,
          });

          setStatus("Login successful! Redirecting...");
          toast.success("Logged in successfully!");
          setTimeout(() => {
            navigate("/dashboard");
          }, 1500);
          return;
        }

        // SCENARIO 3: Missing tokens (unexpected state)
        setStatus("Authentication incomplete...");
        toast.error("Authentication failed - missing required information.");
        setTimeout(() => {
          navigate("/login");
        }, 3000);

      } catch (error) {
        console.error("Callback handler error:", error);
        setStatus("Something went wrong...");
        toast.error("An unexpected error occurred.");
        setTimeout(() => {
          navigate("/login");
        }, 3000);
      }
    };

    handleCallback();
  }, [params, navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
      <Loader />
      <div className="text-center mt-40">
        <p className="text-lg font-semibold text-gray-700 dark:text-gray-300 mt-4">
          {status}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
          You will be redirected automatically...
        </p>
      </div>
    </div>
  );
}