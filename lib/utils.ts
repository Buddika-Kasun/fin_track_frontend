import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/*
const colors = [
  "#3B82F6", // blue-500
  "#EF4444", // red-500
  "#10B981", // green-500
  "#F59E0B", // amber-500
  "#8B5CF6", // violet-500
  "#EC4899", // pink-500
  "#14B8A6", // teal-500
  "#F97316", // orange-500
];
*/

/*
const colors = [
  "#3B82F6", // blue-500
  "#2563EB", // blue-600
  "#1D4ED8", // blue-700
  "#EF4444", // red-500
  "#DC2626", // red-600
  "#B91C1C", // red-700
  "#10B981", // green-500
  "#059669", // green-600
  "#047857", // green-700
  "#F59E0B", // amber-500
  "#D97706", // amber-600
  "#B45309", // amber-700
  "#8B5CF6", // violet-500
  "#7C3AED", // violet-600
  "#6D28D9", // violet-700
  "#EC4899", // pink-500
  "#DB2777", // pink-600
  "#BE185D", // pink-700
  "#14B8A6", // teal-500
  "#0D9488", // teal-600
  "#0F766E", // teal-700
  "#F97316", // orange-500
  "#EA580C", // orange-600
  "#C2410C", // orange-700
  "#6366F1", // indigo-500
  "#4F46E5", // indigo-600
  "#4338CA", // indigo-700
  "#22D3EE", // cyan-400
  "#06B6D4", // cyan-500
  "#0891B2", // cyan-600
  "#84CC16", // lime-500
  "#65A30D", // lime-600
  "#4D7C0F", // lime-700
  "#F43F5E", // rose-500
  "#E11D48", // rose-600
  "#BE123C", // rose-700
  "#636363", // gray-500
  "#525252", // gray-600
  "#404040", // gray-700
  "#0EA5E9", // sky-500
  "#0284C7", // sky-600
  "#0369A1", // sky-700
  "#FACC15", // yellow-400
  "#EAB308", // yellow-500
  "#CA8A04", // yellow-600
  "#C084FC", // purple-300
  "#A855F7", // purple-500
  "#9333EA", // purple-600
  "#F87171", // red-400
  "#34D399", // emerald-400
  "#059669", // emerald-500
  "#FCD34D", // yellow-300
];
*/

const colors = [
  "#F97316", "#6366F1", "#EF4444", "#14B8A6", "#F59E0B",
  "#10B981", "#EC4899", "#636363", "#8B5CF6", "#0EA5E9",
  "#F43F5E", "#059669", "#FCD34D", "#9333EA", "#22D3EE",
  "#D97706", "#BE123C", "#0D9488", "#CA8A04", "#A855F7",
  "#E11D48", "#047857", "#B45309", "#6D28D9", "#0369A1",
  "#B91C1C", "#F87171", "#65A30D", "#4D7C0F", "#4F46E5",
  "#DB2777", "#0F766E", "#084C7C", "#FACC15", "#059669",
  "#C084FC", "#1D4ED8", "#BE185D", "#F87171", "#22D3EE",
  "#0EA5E9", "#C2410C", "#34D399", "#F97316", "#9333EA"
];


export function getRandomColor() {
  const randomIndex = Math.floor(Math.random() * colors.length);
  return colors[randomIndex];
}

import { toast } from "react-hot-toast";
export { toast };

export function getPasswordStrength(password: string) {
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[@$!%*?&]/.test(password);
  const isLong = password.length >= 8;

  if (hasUpper && hasLower && hasNumber && hasSpecial && isLong)
    return { label: "Strong", color: "text-green-500", bar: "bg-green-500 w-full" };

  if (
    isLong &&
    ((hasUpper && hasLower && hasNumber) ||
      (hasLower && hasNumber && hasSpecial) ||
      (hasUpper && hasNumber && hasSpecial))
  )
    return { label: "Good", color: "text-yellow-500", bar: "bg-yellow-500 w-2/3" };

  return { label: "Weak", color: "text-red-500", bar: "bg-red-500 w-1/3" };
}

export const formatDate = (dateValue?: string | Date) => {
  if (!dateValue) return "—";

  // Convert only if it's a string
  const date = typeof dateValue === "string" ? new Date(dateValue) : dateValue;

  if (isNaN(date.getTime())) return "—"; // invalid date check

  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};


