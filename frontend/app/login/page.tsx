 "use client";

import { Mail, Lock, Eye, EyeOff, ListTodo } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import "./login.css";
import { login } from "../../lib/auth";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormData } from "../../schemas/authSchema";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const { refreshUser } = useAuth();
  

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),

    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Form submission
   const onSubmit = async (data: {
  email: string;
  password: string;
}) => {
  try {
    await login(data.email, data.password);

    await refreshUser();

    router.push("/");
  } catch (error) {
    alert(
      error instanceof Error
        ? error.message
        : "Login failed"
    );
  }
};
  return (
    <div className="login-background relative min-h-screen flex items-center justify-center overflow-hidden p-4">

      {/* Floating Background Shapes */}

      <div className="floating-shape absolute top-10 left-10 w-48 h-48 bg-white/10 rounded-full pointer-events-none" />

      <div className="floating-shape absolute bottom-10 right-10 w-64 h-64 bg-blue-400/20 rounded-full pointer-events-none" />

      <div className="floating-shape absolute top-20 right-32 w-24 h-24 bg-purple-400/20 rounded-full pointer-events-none" />

      {/* Login Card */}

      <div className="login-card relative z-10 bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">

        {/* Logo */}

        <div className="flex justify-center mb-5">
          <div className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg">
            <ListTodo size={32} />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-slate-900">
          Welcome Back!
        </h1>

        <p className="text-gray-500 text-center mt-2">
          Sign in to manage your tasks
        </p>

        {/* Login Form */}

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mt-8 space-y-5"
        >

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

            {/* Email Error */}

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
                placeholder="Enter your password"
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

            {/* Password Error */}

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}

          </div>

          {/* Login Button */}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 hover:shadow-lg transition-all duration-300 cursor-pointer"
          >
            Sign In
          </button>

        </form>

        {/* Registration Link */}

        <p className="text-center text-gray-500 mt-6 text-sm">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="text-blue-600 font-semibold hover:underline"
          >
            Register
          </Link>
        </p>

      </div>

    </div>
  );
}