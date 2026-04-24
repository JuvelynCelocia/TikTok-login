"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function LoginModal() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="bg-black text-white w-full max-w-sm mx-auto rounded-2xl p-6 shadow-xl">
      
      {/* Logo */}
   <div className="absolute right-200 top-0 ml-4 flex items-center gap-2">
  <img
    src="/img/tiktok.jpg"
    alt="TikTok Logo"
    className=" w-10 h-10"
  />
  <span className="text-2xl text-white font-bold">TikTok</span>
</div>
      {/* Title */}
      <h1 className="text-2xl font-semibold text-center mb-6">
        Log in to TikTok
      </h1>

      {/* Email */}
      <div className="mb-4">
        <label className="text-sm text-gray-300">Email</label>
        <input
          type="email"
          placeholder="Email"
          className="w-full bg-[#1f1f1f] border border-gray-700 rounded-lg px-4 py-3 mt-1 focus:outline-none focus:ring-2 focus:ring-pink-500"
        />
      </div>

      {/* Password */}
      <div className="mb-3">
        <label className="text-sm text-gray-300">Password</label>

        <div className="relative mt-1">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full bg-[#1f1f1f] border border-gray-700 rounded-lg px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
      </div>

      <p className="text-sm text-gray-400 mb-4 cursor-pointer hover:underline">
        Forgot password?
      </p>

      {/* Login Button */}
      <button className="w-full bg-[#fe2c55] hover:bg-[#e11d48] text-white py-3 rounded-lg font-semibold transition">
        Log in
      </button>

      <p className="text-center my-4 text-gray-400">OR</p>

      {/* Google */}
      <button className="w-full bg-black text-white py-3 rounded-lg flex items-center justify-center gap-2 hover:opacity-20">
        <img src="/img/google.jpg" alt="google" className="w-5 h-5" />
        Continue with Google
      </button>

      {/* Facebook */}
      <button className="w-full bg-black text-white py-3 rounded-lg flex items-center justify-center gap-2 mt-2 hover:opacity-20">
        <img src="/img/fb.jpg" alt="facebook" className="w-5 h-5" />
        Continue with Facebook
      </button>

      <p className="text-xs text-center text-gray-500 mt-6">
        By continuing, you agree to TikTok’s Terms of Service and Privacy Policy.
      </p>
    </div>
  );
}