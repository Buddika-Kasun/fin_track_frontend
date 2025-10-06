/*
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const registrationSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type RegistrationData = z.infer<typeof registrationSchema>;

export function RegistrationForm() {
  const [isLoading, setIsLoading] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegistrationData>({
    resolver: zodResolver(registrationSchema),
  });

  const onSubmit = async (data: RegistrationData) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('Account created successfully!');
      reset();
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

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
          className={`mt-1 bg-[var(--background)] transition-colors duration-500 ${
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
        <Label htmlFor="password" className="form-label">
          Password
        </Label>
        <Input
          id="password"
          type="password"
          placeholder="Enter your password"
          {...register('password')}
          className={`mt-1 bg-[var(--background)] transition-colors duration-500 ${
            errors.password 
              ? 'border-red-300 focus:border-red-500 focus:ring-red-500 dark:focus:ring-red-700' 
              : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:ring-blue-700 focus:ring-blue-500'
          }`}
        />
        {errors.password && (
          <p className="text-sm text-red-600">{errors.password.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword" className="form-label">
          Confirm Password
        </Label>
        <Input
          id="confirmPassword"
          type="password"
          placeholder="Confirm your password"
          {...register('confirmPassword')}
          className={`mt-1 bg-[var(--background)] transition-colors duration-500 ${
            errors.confirmPassword 
              ? 'border-red-300 focus:border-red-500 focus:ring-red-500 dark:focus:ring-red-700' 
              : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:ring-blue-700 focus:ring-blue-500'
          }`}
        />
        {errors.confirmPassword && (
          <p className="text-sm text-red-600">{errors.confirmPassword.message}</p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isLoading}
        className='blue-btn w-full text-md my-2'
      >
        {isLoading ? 'Creating account...' : 'Register'}
      </Button>
    </form>
  );
}
*/

"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { FcGoogle } from "react-icons/fc"; // Google icon
import { FaGithub } from "react-icons/fa"; // GitHub icon
import { useRegistration } from "@/hooks/useRegistration";
import { RegistrationData, registrationSchema } from "@/types/auth";
import { useState } from "react";
import { getPasswordStrength } from "@/lib/utils";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { useRouter } from "next/navigation";
import { useLoading } from "@/context/loadingContext";

export function RegistrationForm() {
  const { handleRegister, isLoading } = useRegistration();
  const [passwordStrength, setPasswordStrength] = useState<{ label: string; color: string; bar: string } | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();
  const { setIsLoading } = useLoading();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegistrationData>({
    resolver: zodResolver(registrationSchema),
  });

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const strength = getPasswordStrength(value);
    setPasswordStrength(strength);
  };

  const onSubmit = async (data: RegistrationData) => {
    setIsLoading(true);
    try {
      const res = await handleRegister(data);
      if (res) {
        reset();
        setPasswordStrength(null);
        router.push("/login");
      }
    } catch {
      // handled in hook
    } finally {
      setIsLoading(false);
    }
  };

  // 🔑 handlers for Google / GitHub OAuth
  const handleGoogleAuth = () => {
    toast("Google auth flow triggered"); 
    // here integrate NextAuth signIn("google")
  };

  const handleGithubAuth = () => {
    toast("GitHub auth flow triggered"); 
    // here integrate NextAuth signIn("github")
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

      <div className="space-y-4">
        <Label htmlFor="name" className="form-label">
          Name
        </Label>
        <Input
          id="name"
          type="text"
          placeholder="Enter your name"
          {...register("name")}
          className={`mt-1 bg-[var(--background)] transition-colors duration-500 ${
            errors.name
              ? "border-red-300 focus:border-red-500 focus:ring-red-500 dark:focus:ring-red-700"
              : "border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:ring-blue-700 focus:ring-blue-500"
          }`}
        />
        {errors.name && (
          <p className="text-sm text-red-600">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-4">
        <Label htmlFor="email" className="form-label">
          Email
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="Enter your email"
          {...register("email")}
          className={`mt-1 bg-[var(--background)] transition-colors duration-500 ${
            errors.email
              ? "border-red-300 focus:border-red-500 focus:ring-red-500 dark:focus:ring-red-700"
              : "border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:ring-blue-700 focus:ring-blue-500"
          }`}
        />
        {errors.email && (
          <p className="text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="password" className="form-label">
          Password
        </Label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            {...register("password")}
            onChange={(e) => {
              handlePasswordChange(e);
              register("password").onChange(e);
            }}
            className={`mt-1 bg-[var(--background)] transition-colors duration-500 ${
              errors.password
                ? "border-red-300 focus:border-red-500 focus:ring-red-500 dark:focus:ring-red-700"
                : "border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:ring-blue-700 focus:ring-blue-500"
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
        {/* Password strength bar */}
        {passwordStrength && (
          <div className="mt-2">
            <div className="h-2 bg-[var(--background)] rounded-full">
              <div className={`h-2 rounded-full transition-all duration-300 ${passwordStrength.bar}`}></div>
            </div>
            <p className={`text-sm mt-1 ${passwordStrength.color}`}>
              {passwordStrength.label}
            </p>
          </div>
        )}
        {errors.password && (
          <p className="text-sm text-red-600">{errors.password.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword" className="form-label">
          Confirm Password
        </Label>
        <Input
          id="confirmPassword"
          type="password"
          placeholder="Confirm your password"
          {...register("confirmPassword")}
          className={`mt-1 bg-[var(--background)] transition-colors duration-500 ${
            errors.confirmPassword
              ? "border-red-300 focus:border-red-500 focus:ring-red-500 dark:focus:ring-red-700"
              : "border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:ring-blue-700 focus:ring-blue-500"
          }`}
        />
        {errors.confirmPassword && (
          <p className="text-sm text-red-600">{errors.confirmPassword.message}</p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isLoading}
        className="blue-btn w-full text-md my-2"
      >
        {isLoading ? "Creating account..." : "Register"}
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
