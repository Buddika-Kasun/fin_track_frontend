"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import Cookies from "js-cookie";
import { getUser } from "@/api/authApi";

interface User {
    id: string;
    name: string;
    email: string;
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

  // Fetch user from backend using token (only if logged in)
  const fetchUser = async () => {
    try {
      const token = Cookies.get("accessToken");
      if (!token) return;

      const res = await getUser(token) as User;

      setUser(res);
    } catch (error) {
      console.error("Error fetching user:", error);
    }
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
