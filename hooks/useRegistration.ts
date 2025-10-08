import { useState } from "react";
import { registerUser } from "../api/authApi";
import { RegistrationData } from "../types/auth";
import { toast } from "@/lib/utils"
import { useLoading } from "@/context/loadingContext";

export const useRegistration = () => {

  const { setIsLoading, isLoading } = useLoading();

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

  return { handleRegister, isLoading };
};
