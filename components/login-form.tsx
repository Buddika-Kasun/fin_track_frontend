'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import Link from 'next/link';
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { AiFillEye, AiFillEyeInvisible } from 'react-icons/ai';
import { useRouter } from 'next/navigation';
import { useLogin } from '@/hooks/useLogin';
import { loginSchema, LoginData } from '@/types/auth';
import { useLoading } from '@/context/loadingContext';

export function LoginForm() {
  const router = useRouter();
  const { setIsLoading } = useLoading();
  const { handleLogin, isLoading } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { remember: false }, // Default unchecked
  });

  const onSubmit = async (data: LoginData) => {
    setIsLoading(true);
    try {
      const res = await handleLogin(data);
      if (res) {
        reset();
        router.push("/dashboard");
      }
    } catch {
      // handled in hook
    } finally {
      setIsLoading(false);
    }
  };

  // OAuth handlers (replace with NextAuth signIn)
  const handleGoogleAuth = () => {
    toast("Google login triggered");
  };

  const handleGithubAuth = () => {
    toast("GitHub login triggered");
  };

  const [showPassword, setShowPassword] = useState(false);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        <Label htmlFor="email" className="form-label">
          Email
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="Enter your email"
          {...register('email')}
          className={`mt-1 bg-[var(--background)] transition-colors duration-300 ${
            errors.email
              ? 'border-red-300 focus:border-red-500 focus:ring-red-500 dark:focus:ring-red-700'
              : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:ring-blue-700 focus:ring-blue-500'
          }`}
        />
        {errors.email && (
          <p className="text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between pr-1">
          <Label htmlFor="password" className="form-label">
            Password
          </Label>
          <p className="text-sm form-label">
            <Link
              href="/forgot-password"
              className="text-blue-600 hover:text-blue-700 underline font-medium"
            >
              Forgot password?
            </Link>
          </p>
        </div>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            {...register('password')}
            className={`mt-1 bg-[var(--background)] transition-colors duration-300 ${
              errors.password
                ? 'border-red-300 focus:border-red-500 focus:ring-red-500 dark:focus:ring-red-700'
                : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:ring-blue-700 focus:ring-blue-500'
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 cursor-pointer transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
          </button>
        </div>
        {errors.password && (
          <p className="text-sm text-red-600">{errors.password.message}</p>
        )}
      </div>

      {/* ✅ Remember me */}
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          id="remember"
          {...register("remember")}
          className="
            h-4 w-4 
            rounded 
            border border-gray-400 dark:border-gray-600 
            bg-[var(--background)] 
            checked:bg-[var(--background)] 
          text-blue-600    
            cursor-pointer
          "
        />
        <Label htmlFor="remember" className="pl-2 form-label">Remember me</Label>
      </div>

      <Button
        type="submit"
        disabled={isLoading}
        className="blue-btn w-full text-md my-2"
      >
        {isLoading ? 'Logging in...' : 'Login'}
      </Button>

      {/* Divider */}
      <div className="relative mt-6 mb-4">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-gray-300 dark:border-gray-600" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-[var(--background)] px-2 text-gray-500">
            or continue with
          </span>
        </div>
      </div>

      {/* OAuth Buttons */}
      <div className="flex gap-4 pb-2">
        <Button
          type="button"
          onClick={handleGoogleAuth}
          className="w-full flex items-center justify-center gap-2 bg-[var(--background)] dark:hover:bg-gray-800 cursor-pointer border border-gray-300 dark:border-gray-700 hover:bg-gray-100"
        >
          <FcGoogle className="h-5 w-5" />
          Google
        </Button>
        <Button
          type="button"
          onClick={handleGithubAuth}
          className="w-full flex items-center justify-center gap-2 bg-[var(--background)] dark:hover:bg-gray-800 cursor-pointer border border-gray-300 dark:border-gray-700 hover:bg-gray-100"
        >
          <FaGithub className="h-5 w-5" />
          GitHub
        </Button>
      </div>
    </form>
  );
}
