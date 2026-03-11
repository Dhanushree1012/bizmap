"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Role = "entrepreneur" | "seller" | "admin";

const ADMIN_EMAIL = "dhanushree@1012";
const ADMIN_PASSWORD = "dhanu@1012";

export default function LoginPage() {
  // this page is now a landing page offering separate login entry points for
  // entrepreneurs and sellers. the actual forms live under
  // /login/entrepreneur and /login/seller.

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-primary-50/30 to-accent-50/30 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%230ea5e9%22 fill-opacity=%220.03%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40" />

      <div className="relative w-full max-w-md">
        <div className="rounded-2xl border border-slate-200/80 bg-white/90 backdrop-blur-xl shadow-xl shadow-slate-200/50 p-8">
          <div className="text-center mb-8">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 shadow-lg shadow-primary-500/30 mb-4">
              <span className="text-2xl font-bold text-white">B</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
              BizMap
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Select your role to sign in or create an account
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <a
                href="/login/entrepreneur"
                className="block w-full rounded-lg bg-primary-500 px-4 py-3 text-center font-semibold text-white shadow-lg hover:bg-primary-600 transition"
              >
                Entrepreneur Sign In
              </a>
              <a
                href="/signup/entrepreneur"
                className="block text-center text-sm text-primary-600 hover:underline"
              >
                New here? Sign up
              </a>
            </div>
            <div className="space-y-2">
              <a
                href="/login/seller"
                className="block w-full rounded-lg bg-accent-500 px-4 py-3 text-center font-semibold text-white shadow-lg hover:bg-accent-600 transition"
              >
                Seller Sign In
              </a>
              <a
                href="/signup/seller"
                className="block text-center text-sm text-primary-600 hover:underline"
              >
                New here? Sign up
              </a>
            </div>
            <a
              href="/login/admin"
              className="block w-full rounded-lg border border-slate-300 px-4 py-3 text-center font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              Admin Sign In
            </a>
          </div>

          <p className="mt-6 text-center text-xs text-slate-500">
            By signing in, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
  }
