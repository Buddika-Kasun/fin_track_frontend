"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { ChangePasswordData, changePasswordSchema } from "@/types/auth";
import { useScrollLock } from "@/hooks/useScrollLock";

interface ChangePasswordFormProps {
  close: () => void;
}

export function ChangePasswordForm({ close }: ChangePasswordFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ChangePasswordData>({
    resolver: zodResolver(changePasswordSchema),
  });

  useScrollLock(true);
    
  const handleClose = () => {
      close();
      reset();
  };

  const onSubmit = async (data: ChangePasswordData) => {
    setIsLoading(true);
    try {
      // Example API call simulation
      await new Promise((resolve) => setTimeout(resolve, 2000));

      toast.success("Password changed successfully!");
      reset();
      close?.(); // close modal if provided
    } catch (error) {
      toast.error("Failed to change password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-[var(--background)] rounded-lg shadow-xl p-6 w-full max-w-lg relative">
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black dark:hover:text-white cursor-pointer"
        >
          ✕
        </button>

        <h2 className="text-lg font-semibold mb-4">
          Set Your Password
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Current Password */}
          <div className="space-y-2">
            <Label htmlFor="currentPassword" className="form-label">
              Current Password
            </Label>
            <div className="relative">
              <Input
                id="currentPassword"
                type={showPassword.current ? "text" : "password"}
                placeholder="Enter your current password"
                {...register("currentPassword")}
                className={`mt-1 bg-[var(--background)] transition-colors duration-500 ${
                  errors.currentPassword
                    ? "border-red-300 focus:border-red-500 focus:ring-red-500 dark:focus:ring-red-700"
                    : "border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:ring-blue-700 focus:ring-blue-500"
                }`}
              />
              <button
                type="button"
                onClick={() =>
                  setShowPassword((prev) => ({ ...prev, current: !prev.current }))
                }
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword.current ? <AiFillEyeInvisible /> : <AiFillEye />}
              </button>
            </div>
            {errors.currentPassword && (
              <p className="text-sm text-red-600">{errors.currentPassword.message}</p>
            )}
          </div>

          {/* New Password */}
          <div className="space-y-2">
            <Label htmlFor="newPassword" className="form-label">
              New Password
            </Label>
            <div className="relative">
              <Input
                id="newPassword"
                type={showPassword.new ? "text" : "password"}
                placeholder="Enter your new password"
                {...register("newPassword")}
                className={`mt-1 bg-[var(--background)] transition-colors duration-500 ${
                  errors.newPassword
                    ? "border-red-300 focus:border-red-500 focus:ring-red-500 dark:focus:ring-red-700"
                    : "border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:ring-blue-700 focus:ring-blue-500"
                }`}
              />
              <button
                type="button"
                onClick={() =>
                  setShowPassword((prev) => ({ ...prev, new: !prev.new }))
                }
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword.new ? <AiFillEyeInvisible /> : <AiFillEye />}
              </button>
            </div>
            {errors.newPassword && (
              <p className="text-sm text-red-600">{errors.newPassword.message}</p>
            )}
          </div>

          {/* Confirm New Password */}
          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="form-label">
              Confirm New Password
            </Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                type={showPassword.confirm ? "text" : "password"}
                placeholder="Confirm your new password"
                {...register("confirmPassword")}
                className={`mt-1 bg-[var(--background)] transition-colors duration-500 ${
                  errors.confirmPassword
                    ? "border-red-300 focus:border-red-500 focus:ring-red-500 dark:focus:ring-red-700"
                    : "border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:ring-blue-700 focus:ring-blue-500"
                }`}
              />
              <button
                type="button"
                onClick={() =>
                  setShowPassword((prev) => ({ ...prev, confirm: !prev.confirm }))
                }
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword.confirm ? <AiFillEyeInvisible /> : <AiFillEye />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-sm text-red-600">{errors.confirmPassword.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="blue-btn w-full text-md my-2"
          >
            {isLoading ? "Changing password..." : "Change Password"}
          </Button>
        </form>
      </div>
    </div>
  );
}
