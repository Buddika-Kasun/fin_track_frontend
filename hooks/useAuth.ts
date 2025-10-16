/*
import { loginUser, registerUser} from "../api/authApi";
import { LoginData, RegistrationData } from "../types/auth";
import { toast } from "@/lib/utils"
import Cookies from "js-cookie";
import { useLoading } from "@/context/loadingContext";
import { useUser } from "@/context/userContext";
import { useNavigate } from "./useNavigate";

export const useAuth = () => {

  const { setIsLoading, isLoading } = useLoading();
  const { fetchUser, clearUser } = useUser();
  const { navigate } = useNavigate();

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
          expires: res.expiresIn
        });
        localStorage.setItem("refreshToken", res.refreshToken);
        localStorage.setItem("expiresIn", String(res.expiresIn || 0));
        await fetchUser();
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
      //return false;
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setIsLoading(true);
      window.location.href = "http://localhost:3000/auth/google"; // Start Google OAuth flow
    } catch {
      setIsLoading(false);
      toast.error("Google login failed.");
    } finally {
      //setIsLoading(false);
    }
  };

  const handleRegister = async (data: RegistrationData) => {
    setIsLoading(true);
    try {
      const res = await registerUser(data) as { message?: string };
      toast.success(res.message || "Account created successfully!");
      //return res;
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

  const handleLogout = () => {
    Cookies.remove("accessToken");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("expiresIn");
    setTimeout(() => {
      clearUser();
    }, 1000); // ensure removal after 1 second
    navigate("/login");
  };

  const handleLinkGoogle = () => {};

  return { handleLogin, handleGoogleLogin, handleRegister, handleLogout, handleLinkGoogle, isLoading };
};
*/

// hooks/useAuth.ts
import { loginUser, registerUser, logoutUser } from "../api/authApi";
import { LoginData, RegistrationData } from "../types/auth.type";
import { toast } from "@/lib/utils"
import Cookies from "js-cookie";
import { useLoading } from "@/context/loadingContext";
import { useUser } from "@/context/userContext";
import { useNavigate } from "./useNavigate";

export const useAuth = () => {
  const { setIsLoading, isLoading } = useLoading();
  const { fetchUser, clearUser } = useUser();
  const { navigate } = useNavigate();

  const handleLogin = async (data: LoginData) => {
    setIsLoading(true);
    try {
      const res = await loginUser(data) as { 
        message?: string;
        accessToken?: string;
        refreshToken?: string;
        expiresIn?: number;
      };

      // Save tokens in localStorage and cookie
      if (res.accessToken && res.refreshToken) {
        localStorage.setItem("accessToken", res.accessToken);
        Cookies.set("accessToken", res.accessToken, {
          path: "/",
          expires: res.expiresIn ? new Date(res.expiresIn * 1000) : 7 // 7 days default
        });
        Cookies.set("refreshToken", res.refreshToken);
        localStorage.setItem("refreshToken", res.refreshToken);
        localStorage.setItem("expiresIn", String(res.expiresIn || 0));
        
        await fetchUser();
      }

      toast.success(res.message || "Login successfully!");
      navigate("/dashboard");
      return true;
    } catch (error: unknown) {
      if (error && typeof error === "object" && "response" in error && error.response && typeof error.response === "object" && "data" in error.response && error.response.data && typeof error.response.data === "object" && "message" in error.response.data) {
        // @ts-expect-error: error type is unknown, but we checked the structure
        toast.error(error.response.data.message || "Something went wrong.");
      } else {
        toast.error("Something went wrong.");
      }
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setIsLoading(true);
      // Start Google OAuth flow - redirect to backend
      window.location.href = "http://localhost:3000/auth/google";
    } catch {
      setIsLoading(false);
      toast.error("Google login failed.");
    }
  };

  const handleRegister = async (data: RegistrationData) => {
    setIsLoading(true);
    try {
      const res = await registerUser(data) as { message?: string };
      toast.success(res.message || "Account created successfully!");
      navigate("/login");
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

  const handleLogout = async () => {
    try {
      // Call logout API to invalidate refresh token
      await logoutUser();
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      // Clear local storage and cookies regardless of API call result
      Cookies.remove("accessToken");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("expiresIn");
      
      setTimeout(() => {
        clearUser();
        navigate("/login");
      }, 1000);
    }
  };

  return { 
    handleLogin, 
    handleGoogleLogin, 
    handleRegister, 
    handleLogout,
    isLoading 
  };
};