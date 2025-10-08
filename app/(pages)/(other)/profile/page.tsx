"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useUser } from "@/context/userContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDate, toast } from "@/lib/utils";
//import { updateUserProfile } from "@/api/userApi"; // You’ll create this API function

export default function ProfilePage() {
  const { user, setUser } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    avatar: user?.avatar || "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        avatar: user.avatar || "",
      });
    }
  }, [user]);

  if (!user) {
    return (
        <div className="flex flex-1 flex-col items-center justify-center  min-h-[calc(100vh-170px)]">
            {/* <PageLoader /> */}
            <p className="text-center mt-40 text-gray-600">Loading profile...</p>
        </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  /*const handleSave = async () => {
    try {
      const res = await updateUserProfile(formData);
      setUser(res.user);
      toast.success("Profile updated successfully!");
      setIsEditing(false);
    } catch {
      toast.error("Failed to update profile");
    }
  };*/

  const handleLinkGoogle = () => {
    window.location.href = "http://localhost:3000/auth/google";
  };

  const handleSetPassword = () => {
    //toast.info("Redirecting to password setup...");
    // navigate to password setup page
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[var(--background)]">
      <div className="bg-[var(--header-footer)] shadow-md rounded-2xl w-full max-w-3xl flex flex-col md:flex-row overflow-hidden">
        
        {/* LEFT SIDE */}
        <div className="md:w-1/2 flex flex-col items-center justify-center px-6">
          <div className="w-50 h-50 rounded-full overflow-hidden mb-10">
            <Image
              src={formData.avatar || "/default-avatar.png"}
              alt={user.name || "User"}
              width={128}
              height={128}
              className="object-cover w-full h-full"
            />
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
            Created: {formatDate(user.createdAt)}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Updated: {formatDate(user.updatedAt)}
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="md:w-2/3 my-6 px-6 space-y-4 border-b md:border-b-0 md:border-l border-gray-300 dark:border-gray-700">
          <h2 className="text-2xl font-semibold mb-6">Profile Information</h2>

          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">
                Name
              </label>
              <Input
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">
                Email
              </label>
              <Input
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>
          </div>

          <div className="flex flex-col items-start gap-5 mt-6">
            {isEditing ? (
              <div className="flex gap-3">
                <Button 
                    //onClick={handleSave} 
                    className="blue-btn">
                  Save
                </Button>
                <Button variant="outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
              </div>
            ) : (
              <Button onClick={() => setIsEditing(true)} className="blue-btn">
                Edit Profile
              </Button>
            )}

            <div className="w-full">
              <label className="block text-sm font-medium text-gray-600 dark:text-gray-300">
                Google Account
              </label>
              <Input
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            {/* Conditional button */}
            <div className="flex flex-col w-full gap-3">
                {user.provider == 'both' && (
                    <>
                        <Button 
                            variant="secondary" 
                            className="blue-btn"
                            onClick={handleLinkGoogle}>
                            Change Google Account
                        </Button>
                        <Button 
                            variant="secondary" 
                            className="blue-btn"
                            onClick={handleSetPassword}>
                            Change Password
                        </Button>
                    </>
                )}
                {user.provider == 'local' && (
                    <>
                        <Button 
                            variant="secondary" 
                            className="blue-btn"
                            onClick={handleLinkGoogle}>
                            Link Google Account
                        </Button>
                        <Button 
                            variant="secondary" 
                            className="blue-btn"
                            onClick={handleSetPassword}>
                            Change Password
                        </Button>
                    </>
                )}
                {user.provider == 'google' && (
                    <>
                        <Button 
                            variant="secondary" 
                            className="blue-btn"
                            onClick={handleLinkGoogle}>
                            Change Google Account
                        </Button>
                        <Button 
                            variant="secondary" 
                            className="blue-btn"
                            onClick={handleSetPassword}>
                            Set Password
                        </Button>
                    </>
                )}

                <Button 
                    variant="secondary" 
                    className="red-btn mt-8"
                    onClick={handleSetPassword}>
                    Deactivate Account
                </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
