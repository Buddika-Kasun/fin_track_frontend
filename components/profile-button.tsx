"use client";

import Image from "next/image";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUser } from "@/context/userContext";
import { useNavigate } from "@/hooks/useNavigate";
import { useIsActive } from "@/hooks/useIsActive";

export default function ProfileButton() {
  const { user } = useUser();
  const { navigate } = useNavigate();
  const isActive = useIsActive();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => navigate("/profile")}
      disabled={isActive("/profile")}
      className="relative rounded-full bg-gray-200 dark:bg-gray-700 cursor-pointer hover:bg-gray-400 dark:hover:bg-gray-800 transition-all duration-200 flex items-center justify-center"
    >
      {user?.avatar ? (
        <Image
          src={user.avatar}
          alt={user.name || "User"}
          width={37}
          height={37}
          className="rounded-full object-cover"
        />
      ) : (
        <User className="w-5 h-5 text-gray-700 dark:text-gray-300" />
      )}
    </Button>
  );
}
