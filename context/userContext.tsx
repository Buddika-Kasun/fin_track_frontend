"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Cookies from "js-cookie";
import { getUser } from "@/api/authApi";
import { useNavigate } from "@/hooks/useNavigate";

interface User {
    id: string;
    name: string;
    email: string;
    googleMail?: string;
    avatar?: string;
    role: string,
    provider: string,
    hasPassword: boolean,
    hasGoogle: boolean,
    isActive: boolean,
    createdAt: Date,
    updatedAt: Date,
}

interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  fetchUser: () => Promise<void>;
  clearUser: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const { navigate } = useNavigate();

  // Fetch user from backend using token (only if logged in)
  const fetchUser = async () => {
    try {
      const token = Cookies.get("accessToken");
      if (!token) {
        navigate("/login");
        return;
      }

      const res = await getUser() as User;

      setUser(res);
    } catch (error: unknown) {
      console.error("Error fetching user:", error);
      
      // Type-safe error handling
      if (error instanceof Error) {
        const errorMessage = error.message.toLowerCase();
        
        const isAuthError = 
          errorMessage.includes('unauthorized') ||
          errorMessage.includes('user not found') ||
          errorMessage.includes('invalid token') ||
          errorMessage.includes('jwt') ||
          errorMessage.includes('authentication');

        if (isAuthError) {
          handleAuthError();
          return;
        }
      }

      // Check for Axios response errors
      if (typeof error === 'object' && error !== null && 'response' in error) {
        const axiosError = error as { response?: { status?: number } };
        const status = axiosError.response?.status;
        
        if (status === 401 || status === 403 || status === 404) {
          handleAuthError();
          return;
        }
      }
    }
  };

  // Helper function to handle authentication errors
  const handleAuthError = () => {
    console.log("Authentication error detected, redirecting to login");
    
    // Clear all authentication data
    Cookies.remove("accessToken");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("expiresIn");
    
    // Clear user state
    setUser(null);
    
    // Navigate to login
    navigate("/login");
  };

  const clearUser = () => setUser(null);

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, fetchUser, clearUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
