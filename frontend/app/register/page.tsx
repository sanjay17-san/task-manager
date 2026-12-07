 
"use client";

import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  UserRoundPlus,
} from "lucide-react";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {register as registerUser } from "../../lib/auth";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  registerSchema,
  type RegisterFormData,
} from "../../schemas/authSchema";

import "../login/login.css";

export default function RegisterPage() {

  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),

    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  // Registration form submission
   const onSubmit = async (data: {
  name: string;
  email: string;
  password: string;
}) => {
  try {
    await registerUser(
      data.name,
      data.email,
      data.password
    );

    alert("Registration successful");

    router.push("/login");
  } catch (error) {
    alert(
      error instanceof Error
        ? error.message
        : "Registration failed"
    );
  }
};

  return (
    <div className="login-background relative min-h-screen flex items-center justify-center overflow-hidden p-4">

      {/* Animated Background Shapes */}

      <div className="floating-shape absolute top-10 left-10 w-48 h-48 bg-white/10 rounded-full pointer-events-none" />

      <div className="floating-shape absolute bottom-10 right-10 w-64 h-64 bg-blue-400/20 rounded-full pointer-events-none" />

      <div className="floating-shape absolute top-20 right-32 w-24 h-24 bg-purple-400/20 rounded-full pointer-events-none" />

      {/* Registration Card */}

      <div className="login-card relative z-10 bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">

        {/* Logo */}

        <div className="flex justify-center mb-5">
          <div className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg">
            <UserRoundPlus size={32} />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-slate-900">
          Create Account
        </h1>

        <p className="text-gray-500 text-center mt-2">
          Start managing your tasks today
        </p>

        {/* Registration Form */}

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mt-6 space-y-4"
        >

          {/* Full Name */}

          <div>
            <label htmlFor="name" className="block font-medium text-slate-700 mb-2">
              Full Name
            </label>

            <div className="relative">

              <User
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                id="name"
                type="text"
                placeholder="Enter your full name"
                {...register("name")}
                className="w-full border border-gray-300 rounded-xl pl-10 pr-4 py-3 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />

            </div>

            {errors.name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Email Address */}

          <div>
            <label htmlFor="email" className="block font-medium text-slate-700 mb-2">
              Email Address
            </label>

            <div className="relative">

              <Mail
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                {...register("email")}
                className="w-full border border-gray-300 rounded-xl pl-10 pr-4 py-3 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />

            </div>

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}

          <div>
            <label htmlFor="password" className="block font-medium text-slate-700 mb-2">
              Password
            </label>

            <div className="relative">

              <Lock
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                {...register("password")}
                className="w-full border border-gray-300 rounded-xl pl-10 pr-12 py-3 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>

            </div>

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}

          <div>
            <label htmlFor="confirmPassword" className="block font-medium text-slate-700 mb-2">
              Confirm Password
            </label>

            <div className="relative">

              <Lock
                size={20}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                {...register("confirmPassword")}
                className="w-full border border-gray-300 rounded-xl pl-10 pr-12 py-3 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                aria-label={showConfirmPassword ? "Hide confirmation password" : "Show confirmation password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer"
              >
                {showConfirmPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>

            </div>

            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Create Account Button */}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 hover:shadow-lg transition-all duration-300 cursor-pointer"
          >
            Create Account
          </button>

        </form>

        {/* Login Page Link */}

        <p className="text-center text-gray-500 mt-6 text-sm">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-blue-600 font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>

      </div>
    </div>
  );
}
