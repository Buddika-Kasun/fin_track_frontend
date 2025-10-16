"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { SetPasswordData, setPasswordSchema } from "@/types/user.type";
import { useScrollLock } from "@/hooks/useScrollLock";
import { useLoading } from "@/context/loadingContext";
import { setPassword } from "@/api/userApi";
import { getPasswordStrength, toast } from "@/lib/utils";
import Loader from "./loader";
import { useUser } from "@/context/userContext";

interface SetPasswordFormProps {
  close: () => void;
}

export function SetPasswordForm({ close }: SetPasswordFormProps) {
    const [showPassword, setShowPassword] = useState({
        newPassword: false,
        confirm: false,
    });

    const { fetchUser } = useUser();

    const [passwordStrength, setPasswordStrength] = useState<{ label: string; color: string; bar: string } | null>(null);

    const { isLoading, setIsLoading } = useLoading();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<SetPasswordData>({
        resolver: zodResolver(setPasswordSchema),
    });

    useScrollLock(true);

    const handleClose = () => {
        close();
        reset();
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (!value) {
            setPasswordStrength(null);
            return;
        }
        const strength = getPasswordStrength(value);
        setPasswordStrength(strength);
    };

  const onSubmit = async (data: SetPasswordData) => {
    setIsLoading(true);
    try {

      await setPassword(data);

      toast.success("Password set successfully!");

      fetchUser();

      reset();
      close();
    } catch {
      //toast.error("Failed to set password. Please try again.");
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
          Set Password
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Password */}
            <div className="space-y-2">
                <Label htmlFor="password" className="form-label">
                Password
                </Label>
                <div className="relative">
                <Input
                    id="password"
                    type={showPassword.newPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    {...register("newPassword")}
                    onChange={(e) => {
                        handlePasswordChange(e);
                        register("newPassword").onChange(e);
                    }}
                    className={`mt-1 bg-[var(--background)] transition-colors duration-500 ${
                    errors.newPassword
                        ? "border-red-300 focus:border-red-500 focus:ring-red-500 dark:focus:ring-red-700"
                        : "border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:ring-blue-700 focus:ring-blue-500"
                    }`}
                />
                <button
                    type="button"
                    onClick={() =>
                    setShowPassword((prev) => ({ ...prev, newPassword: !prev.newPassword }))
                    }
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                    {showPassword.newPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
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
                {errors.newPassword && (
                <p className="text-sm text-red-600">{errors.newPassword.message}</p>
                )}
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="form-label">
                Confirm Password
                </Label>
                <div className="relative">
                <Input
                    id="confirmPassword"
                    type={showPassword.confirm ? "text" : "password"}
                    placeholder="Confirm your password"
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
                {isLoading ? "Setting password..." : "Set Password"}
            </Button>
        </form>
        {isLoading && <Loader />}
      </div>
    </div>
  );
}
