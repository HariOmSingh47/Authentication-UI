"use client"

import Link from "next/link"

export default function Login() {

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-700 via-purple-600 to-pink-500 px-4">

      <div className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-between gap-12">

        {/* LEFT CONTENT */}
        <div className="text-white max-w-md">

          <h1 className="text-5xl font-bold mb-6 leading-tight">
            InfluConnect
          </h1>

          <p className="text-lg mb-8 opacity-90">
            Discover influencers, grow your brand, and build powerful collaborations effortlessly.
          </p>

          <div className="space-y-3 text-sm opacity-90">
            <p>✔ Find verified influencers</p>
            <p>✔ Boost your brand reach</p>
            <p>✔ Secure and fast deals</p>
          </div>

        </div>

        {/* LOGIN CARD */}
        <div className="bg-white/80 backdrop-blur-xl border border-white/30 p-8 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.2)] w-full max-w-md">

          <h2 className="text-2xl font-bold text-center mb-2 text-gray-800">
            Welcome Back 👋
          </h2>

          <p className="text-center text-gray-600 mb-6 text-sm">
            Login to your account
          </p>

          <form className="space-y-4">

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                placeholder="Email"
                className="w-full border border-gray-300 p-3 pl-10 rounded-lg 
                text-gray-800 placeholder-gray-600 
                focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              />
              <span className="absolute left-3 top-3 text-gray-600">📧</span>
            </div>

            {/* Password */}
            <div className="relative">
              <input
                type="password"
                placeholder="Password"
                className="w-full border border-gray-300 p-3 pl-10 rounded-lg 
                text-gray-800 placeholder-gray-600 
                focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              />
              <span className="absolute left-3 top-3 text-gray-400">🔒</span>
            </div>

            {/* Options */}
            <div className="flex justify-between text-sm text-gray-600">

              <label className="flex gap-2 items-center">
                <input type="checkbox" />
                Remember me
              </label>

              <Link href="/auth/forgot-password" className="text-pink-500 hover:underline">
                Forgot password?
              </Link>

            </div>

            {/* Button */}
            <button className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-lg font-medium hover:opacity-90 hover:shadow-lg transition duration-300">
              Login
            </button>

            {/* Signup */}
            <p className="text-center text-sm text-gray-600">
              Don't have an account?{" "}
              <Link href="/auth/signup" className="text-pink-500 font-medium hover:underline">
                Sign Up
              </Link>
            </p>

          </form>

        </div>

      </div>

    </div>

  )
}