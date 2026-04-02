"use client"

import { useState } from "react"
import Link from "next/link"

export default function Signup() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    accountType: "brand"
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(form)
  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-700 via-purple-600 to-pink-500 px-4">

      <div className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-between gap-12">

        {/* LEFT CONTENT */}
        <div className="text-white max-w-md">

          <h1 className="text-5xl font-bold mb-6 leading-tight">
            InfluConnect
          </h1>

          <p className="text-lg mb-8 opacity-90">
            Join the platform where brands and influencers collaborate and grow together.
          </p>

          <div className="space-y-3 text-sm opacity-90">
            <p>✔ Create your profile</p>
            <p>✔ Connect instantly</p>
            <p>✔ Start collaborations</p>
          </div>

        </div>

        {/* SIGNUP CARD */}
        <div className="bg-white/80 backdrop-blur-xl border border-white/30 p-8 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.2)] w-full max-w-md">

          <h2 className="text-2xl font-bold text-center mb-2 text-gray-800">
            Create Account 🚀
          </h2>

          <p className="text-center text-gray-600 mb-6 text-sm">
            Sign up to get started
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Name */}
            <div className="relative">
              <input
                type="text"
                name="name"
                placeholder="Name"
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 pl-10 rounded-lg 
                text-gray-800 placeholder-gray-600 
                focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              />
              <span className="absolute left-3 top-3 text-gray-400">👤</span>
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 pl-10 rounded-lg 
                text-gray-800 placeholder-gray-600 
                focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              />
              <span className="absolute left-3 top-3 text-gray-400">📧</span>
            </div>

            {/* Password */}
            <div className="relative">
              <input
                type="password"
                name="password"
                placeholder="Password"
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 pl-10 rounded-lg 
                text-gray-800 placeholder-gray-600 
                focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              />
              <span className="absolute left-3 top-3 text-gray-400">🔒</span>
            </div>

            {/* Account Type */}
            <div>
              <p className="text-sm mb-2 text-gray-600">Account Type</p>

              <div className="flex gap-6 text-gray-700">

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="accountType"
                    value="brand"
                    onChange={handleChange}
                    defaultChecked
                  />
                  Brand
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="accountType"
                    value="influencer"
                    onChange={handleChange}
                  />
                  Influencer
                </label>

              </div>
            </div>

            {/* Button */}
            <button className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-lg font-medium hover:opacity-90 hover:shadow-lg transition duration-300">
              Sign Up
            </button>

            {/* Login Link */}
            <p className="text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-pink-500 font-medium hover:underline">
                Login
              </Link>
            </p>

          </form>

        </div>

      </div>

    </div>

  )
}