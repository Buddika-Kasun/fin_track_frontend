"use client";

import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Moon, Sun, FolderOpen, LayoutDashboard, FileBarChart, ListOrdered, Settings, LogOut } from "lucide-react";
import Cookies from "js-cookie";
import ProfileButton from "./profile-button";
import { useUser } from "@/context/userContext";
import { useNavigate } from "@/hooks/useNavigate";
import { useEffect, useState } from "react";
import { useLoading } from "@/context/loadingContext";
import { useIsActive } from "@/hooks/useIsActive";

const Header = () => {
    const { clearUser } = useUser();
    const isActive = useIsActive();

    const { theme, setTheme, resolvedTheme } = useTheme();
    const { navigate } = useNavigate();
    const { setIsLoading } = useLoading();
    const [pendingTheme, setPendingTheme] = useState<string | null>(null);
  
    const handleThemeToggle = () => {
      const newTheme = theme === "dark" ? "light" : "dark";
      setPendingTheme(newTheme);
      setIsLoading(true);
      setTheme(newTheme);
    };
  
    // When theme finishes switching
    useEffect(() => {
      if (pendingTheme && resolvedTheme === pendingTheme) {
        setIsLoading(false);
        setPendingTheme(null);
      }
    }, [resolvedTheme, pendingTheme, setIsLoading]);

  const handleLogout = () => {
    Cookies.remove("accessToken");
    localStorage.removeItem("accessToken");
    setTimeout(() => {
      clearUser();
    }, 1000); // ensure removal after 1 second
    navigate("/login");
  };

  // get current date in YYYY-MM-DD format
  const getCurrentDate = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  };

  return (
    <header className="header-footer border-b dark:border-gray-700 border-gray-200 shadow-lg sticky top-0 z-30">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-700 rounded-md flex items-center justify-center">
              <FolderOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">FinTrack</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-gray-400 text-sm font-medium text-muted-foreground transition-colors">
            <Button
              variant="ghost"
              size="icon"
              disabled={isActive("/dashboard")}
              className={`cursor-pointer hover:text-black dark:hover:text-gray-200 transition-all duration-200 disabled:text-blue-700 disabled:dark:text-blue-600`}
              onClick={() => navigate("/dashboard")}
            >
              <LayoutDashboard className="w-5 h-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              disabled={isActive("/reports")}
              className={`cursor-pointer hover:text-black dark:hover:text-gray-200 transition-all duration-20 disabled:text-blue-700 disabled:dark:text-blue-600`}
              onClick={() => navigate("/reports")}
            >
              <FileBarChart className="w-5 h-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              disabled={isActive("/transactions")}
              className={`cursor-pointer hover:text-black dark:hover:text-gray-200 transition-all duration-200 disabled:text-blue-700 disabled:dark:text-blue-600`}
              onClick={() => navigate(`/transactions/?date=${getCurrentDate()}`)}
            >
              <ListOrdered className="w-5 h-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              disabled={isActive("/settings")}
              className={`cursor-pointer hover:text-black dark:hover:text-gray-200 transition-all duration-200 disabled:text-blue-700 disabled:dark:text-blue-600`}
              onClick={() => navigate("/settings")}
            >
              <Settings className="w-5 h-5" />
            </Button>
          </nav>

          {/* Right side */}
          <div className="flex items-center space-x-1">
            {/* Theme toggle */}
            <div className="pr-4 flex items-center">
              <Button
                variant="ghost"
                size="icon"
                className="w-6 h-6 cursor-pointer"
                onClick={handleThemeToggle}
              >
                {theme === "dark" ? (
                  <Moon className="rotate-90 scale-0 dark:rotate-0 dark:scale-100 theme-btn z-0 dark:z-40" />
                ) : (
                  <Sun className="rotate-0 scale-100 hover:rotate-45 dark:-rotate-90 dark:scale-0 theme-btn z-40 dark:z-0" />
                )}
                <span className="sr-only">Toggle theme</span>
              </Button>
            </div>

            {/* Profile */}
            <ProfileButton />

            {/* Logout */}
            <Button variant="ghost" size="icon" className="cursor-pointer" onClick={handleLogout}>
              <LogOut className="w-5 h-5 text-red-500 hover:text-red-600" />
            </Button>
          </div>
        </div>
      </div>

    </header>
  );
};

export default Header;
