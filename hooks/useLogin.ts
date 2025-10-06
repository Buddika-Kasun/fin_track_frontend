import { useState } from "react";
import { loginUser} from "../api/authApi";
import { LoginData } from "../types/auth";
import { toast } from "@/lib/utils"
import Cookies from "js-cookie";

export const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (data: LoginData) => {
    setIsLoading(true);
    try {
      const res = await loginUser(data) as { 
        message?: string;
        accessToken?: string;
        refreshToken?: string;
        expiresIn?: number;
    };

      // Save tokens in localStorage and cookie)
      if (res.accessToken && res.refreshToken) {
        localStorage.setItem("accessToken", res.accessToken);
        Cookies.set(
          "accessToken", 
          res.accessToken, {
          path: "/",
          expires: 1 // 1 day
        });
        localStorage.setItem("refreshToken", res.refreshToken);
        localStorage.setItem("expiresIn", String(res.expiresIn || 0));
      }

      toast.success(res.message || "Login successfully!");
      return true;
    } catch (error: unknown) {
      if (error && typeof error === "object" && "response" in error && error.response && typeof error.response === "object" && "data" in error.response && error.response.data && typeof error.response.data === "object" && "message" in error.response.data) {
        // @ts-expect-error: error type is unknown, but we checked the structure
        toast.error(error.response.data.message || "Something went wrong.");
      } else {
        toast.error("Something went wrong.");
      }
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return { handleLogin, isLoading };
};
