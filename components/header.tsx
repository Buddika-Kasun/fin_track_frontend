"use client";

import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Moon, Sun, FolderOpen, LayoutDashboard, FileBarChart, ListOrdered, Settings, LogOut, User } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import Cookies from "js-cookie";

const Header = () => {
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname(); // get current path

  const handleLogout = () => {
    Cookies.remove("accessToken");
    localStorage.removeItem("accessToken");
    router.push("/login");
  };

  // helper to check active path
  const isActive = (path: string) => {
    if (path === "/transactions") {
      // highlight for any /transactions/* path
      return pathname.startsWith("/transactions");
    }
    return pathname === path;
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
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
              <FolderOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">FinTrack</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-gray-400 text-sm font-medium text-muted-foreground transition-colors">
            <Button
              variant="ghost"
              size="icon"
              disabled={isActive("/dashboard") ? true : false}
              className={`cursor-pointer hover:text-black dark:hover:text-gray-200 transition-all duration-200 disabled:text-blue-700 disabled:dark:text-blue-600`}
              onClick={() => router.push("/dashboard")}
            >
              <LayoutDashboard className="w-5 h-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              disabled={isActive("/reports") ? true : false}
              className={`cursor-pointer hover:text-black dark:hover:text-gray-200 transition-all duration-20 disabled:text-blue-700 disabled:dark:text-blue-600`}
              onClick={() => router.push("/reports")}
            >
              <FileBarChart className="w-5 h-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              disabled={isActive("/transactions") ? true : false}
              className={`cursor-pointer hover:text-black dark:hover:text-gray-200 transition-all duration-200
 disabled:text-blue-700 disabled:dark:text-blue-600`}
              onClick={() => router.push("/transactions/" + getCurrentDate())}
            >
              <ListOrdered className="w-5 h-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              disabled={isActive("/settings") ? true : false}
              className={`cursor-pointer hover:text-black dark:hover:text-gray-200 transition-all duration-200 disabled:text-blue-700 disabled:dark:text-blue-600`}
              onClick={() => router.push("/settings")}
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
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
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
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full bg-gray-200 dark:bg-gray-700 cursor-pointer hover:scale-105 transition-all duration-200"
              onClick={() => router.push("/profile")}
            >
              <User className="w-5 h-5" />
            </Button>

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
