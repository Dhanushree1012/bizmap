"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

interface User {
  email: string;
  role: "entrepreneur" | "seller" | "admin";
}

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("bizmap_user");
      if (!stored) {
        router.replace("/login");
        return;
      }
      try {
        const userData = JSON.parse(stored) as User;
        setUser(userData);
      } catch {
        router.replace("/login");
      }
    }
    setLoading(false);
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-500">Loading...</p>
      </div>
    );
  }

  if (!user) return null;

  const avatarLetter = user.email.charAt(0).toUpperCase();
  const roleDisplay = user.role.charAt(0).toUpperCase() + user.role.slice(1);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Sidebar />
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">Profile</h1>
            <p className="mt-1 text-slate-600">
              Manage your account settings.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white text-2xl font-bold">
                {avatarLetter}
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-900">{user.email}</h2>
                <p className="text-sm text-slate-500">{roleDisplay}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <p className="text-slate-900">{user.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                <p className="text-slate-900">{roleDisplay}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
