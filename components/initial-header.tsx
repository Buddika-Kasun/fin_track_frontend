"use client";

import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Moon, Sun, FolderOpen } from "lucide-react";
import { useNavigate } from "@/hooks/useNavigate";
import { useIsActive } from "@/hooks/useIsActive";
import { useLoading } from "@/context/loadingContext";
import { useEffect, useState } from "react";

const Header = () => {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { navigate } = useNavigate();
  const isActive = useIsActive();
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

  return (
    <header className="header-footer border-b dark:border-gray-700 border-gray-200 shadow-lg sticky top-0 z-30">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-700/90 rounded-md flex items-center justify-center">
              <FolderOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">FinTrack</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-gray-400 text-sm font-medium text-muted-foreground transition-colors">
            <a href="#" className="hover:text-black dark:hover:text-gray-200 transition-all duration-200">Features</a>
            <a href="#" className="hover:text-black dark:hover:text-gray-200 transition-all duration-200">Pricing</a>
            <a href="#" className="hover:text-black dark:hover:text-gray-200 transition-all duration-200">Support</a>
          </nav>

          {/* Right side */}
          <div className="flex items-center space-x-1">
            {/* Theme toggle */}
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

            <>
              <Button
                variant="ghost"
                size="sm"
                className="login-btn px-4"
                disabled={isActive("/login")}
                onClick={() => navigate("/login")}
              >
                Log In
              </Button>
              <Button
                size="sm"
                className="blue-btn"
                onClick={() => navigate("/signup")}
                disabled={isActive("/signup")}
              >
                Sign Up
              </Button>
            </>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
