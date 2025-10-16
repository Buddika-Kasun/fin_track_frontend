"use client";

import PageLoader from "@/components/pageLoader";
import { ThemeProvider } from "@/components/theme-provider";
import { LoadingProvider } from "@/context/loadingContext";
import { SettingsProvider } from "@/context/settingsContext";
import { UserProvider } from "@/context/userContext";
import { Toaster } from "react-hot-toast";


export function AppProvider({ children }: { children: React.ReactNode }) {
  return (
    <LoadingProvider>
        <PageLoader />
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange={false}
        >
            <UserProvider>
                <SettingsProvider>
                    {children}
                </SettingsProvider>
            </UserProvider>
            <Toaster
                position="top-right"
                toastOptions={{
                    duration: 3000,
                    style: { background: "#333", color: "#fff" },
                }}
            />
        </ThemeProvider>
    </LoadingProvider>
  );
}
