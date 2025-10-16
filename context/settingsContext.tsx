"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useUser } from "./userContext";
import { getAllSettings } from "@/api/settingsApi";
import { GroupedSettings, Setting } from "@/types/settings.type";

interface SettingsContextType {
  settings: {
    income: Setting[];
    expense: Setting[];
    payment: Setting[];
  };
  fetchSettings: () => Promise<void>;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider = ({ children }: { children: React.ReactNode }) => {
  const [settings, setSettings] = useState<GroupedSettings>({
    income: [],
    expense: [],
    payment: [],
  });

  const { user } = useUser();

  // Fetch Settings
  const fetchSettings = async () => {
     try {
        const data = await getAllSettings() as GroupedSettings;

        setSettings(data);
    } catch (error) {
        console.error("Failed to fetch settings:", error);
    }
  };

  // Auto-load only when user exists
  useEffect(() => {
    if (user) fetchSettings();
  }, [user]);

  return (
    <SettingsContext.Provider value={{ settings, fetchSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = (): SettingsContextType => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
};
