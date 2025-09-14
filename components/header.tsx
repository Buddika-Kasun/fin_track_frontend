"use client";

import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Moon, Sun, FolderOpen } from 'lucide-react';
import { useRouter } from 'next/navigation';

const Header = () => {
  
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  return (
    <header className="header-footer border-b dark:border-gray-700 border-gray-200 shadow-lg sticky top-0 z-30">
      <div className=" mx-auto px-4 sm:px-6 lg:px-8">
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
            <a href="#" className="hover:text-black dark:hover:text-gray-200 transition-all duration-200">
              Features
            </a>
            <a href="#" className="hover:text-black dark:hover:text-gray-200 transition-all duration-200">
              Pricing
            </a>
            <a href="#" className="hover:text-black dark:hover:text-gray-200 transition-all duration-200">
              Support
            </a>
          </nav>

          {/* Right side */}
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="icon"
              className='w-6 h-6 cursor-pointer'
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {
                theme === 'dark' ? 
                <Moon className="rotate-90 scale-0 dark:rotate-0 dark:scale-100 theme-btn z-0 dark:z-40" />
                : 
                <Sun className="rotate-0 scale-100 hover:rotate-45 dark:-rotate-90 dark:scale-0 theme-btn z-40 dark:z-0" />
              }
              <span className="sr-only">Toggle theme</span>
            </Button>

            <Button 
              variant="ghost" 
              size="sm"
              className='login-btn px-4'
              onClick={() => router.push("/login")}
            >
              Log In
            </Button>
            <Button 
              size="sm"
              className='blue-btn'
              onClick={() => router.push("/signup")}
            >
              Sign Up
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;