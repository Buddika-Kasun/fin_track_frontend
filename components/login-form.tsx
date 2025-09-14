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

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type LoginData = z.infer<typeof loginSchema>;

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginData) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('Login successfully!');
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
                    href="/login"
                    className="text-blue-600 hover:text-blue-700 underline font-medium"
                >
                    Forgot password ?
                </Link>
            </p>
        </div>
        <Input
          id="password"
          type="password"
          placeholder="Enter your password"
          {...register('password')}
          className={`mt-1 bg-[var(--background)] transition-colors duration-300 ${
            errors.password 
              ? 'border-red-300 focus:border-red-500 focus:ring-red-500 dark:focus:ring-red-700' 
              : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:ring-blue-700 focus:ring-blue-500'
          }`}
        />
        {errors.password && (
          <p className="text-sm text-red-600">{errors.password.message}</p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isLoading}
        className='blue-btn w-full text-md my-2'
      >
        {isLoading ? 'Login account...' : 'Login'}
      </Button>
    </form>
  );
}