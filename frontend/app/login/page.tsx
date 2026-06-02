'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Lock, Mail, ChevronRight, Compass } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

export default function LoginPage() {
  const router = useRouter();
  const { login, googleLogin, isLoading, error, clearError } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data: any) => {
    try {
      await login(data.email, data.password, data.rememberMe);
      router.push('/dashboard');
    } catch (err) {
      // Error handled by store
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await googleLogin();
      // No router.push — Supabase redirects automatically
    } catch (err) {
      // Error handled by store
    }
  };

  return (
    <div className="relative min-h-screen bg-[#07070f] flex items-center justify-center p-4 overflow-hidden">
      {/* Glow Blobs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-brandPrimary/10 blur-[100px] animate-blob-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-brandSecondary/10 blur-[100px] animate-blob-medium" />

      {/* Main card */}
      <div className="w-full max-w-md glass-panel rounded-3xl p-8 relative z-10 border border-white/10 shadow-glass">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-brandPrimary to-brandSecondary flex items-center justify-center font-bold text-white shadow-glow-primary mx-auto mb-4 text-xl">
            P
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white mb-2">Welcome Back</h2>
          <p className="text-xs text-gray-400 font-medium">Continue your AI-powered career navigation</p>
        </div>

        {/* Global Error Banner */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <Mail size={16} className="text-gray-500" />
              </span>
              <input
                type="email"
                placeholder="you@example.com"
                className={`
                  w-full bg-white/5 border rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 transition-all
                  ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-brandPrimary focus:ring-brandPrimary'}
                `}
                {...register('email', { 
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                })}
              />
            </div>
            {errors.email && <p className="text-[10px] text-red-400 mt-1.5 font-medium">{errors.email.message as string}</p>}
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Password</label>
              <a href="#" className="text-xs text-brandPrimary hover:text-brandSecondary transition-colors font-medium">Forgot?</a>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <Lock size={16} className="text-gray-500" />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                className={`
                  w-full bg-white/5 border rounded-xl py-3 pl-10 pr-10 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 transition-all
                  ${errors.password ? 'border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-brandPrimary focus:ring-brandPrimary'}
                `}
                {...register('password', { required: 'Password is required' })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-white"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <p className="text-[10px] text-red-400 mt-1.5 font-medium">{errors.password.message as string}</p>}
          </div>

          {/* Remember me */}
          <div className="flex items-center justify-between">
            <label className="flex items-center text-xs font-medium text-gray-400 cursor-pointer select-none">
              <input
                type="checkbox"
                defaultChecked
                className="mr-2 rounded border-white/10 bg-white/5 text-brandPrimary focus:ring-brandPrimary accent-brandPrimary"
                {...register('rememberMe')}
              />
              Remember me
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-brandPrimary to-brandSecondary hover:opacity-90 font-semibold text-sm text-white shadow-glow-primary flex items-center justify-center transition-all disabled:opacity-50"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
            {!isLoading && <ChevronRight size={18} className="ml-1" />}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-6 text-center">
          <hr className="border-white/5" />
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0f0f1e] px-3 text-[10px] font-semibold text-gray-500 uppercase tracking-widest">
            or continue with
          </span>
        </div>

        {/* Google Login */}
        <button
          onClick={handleGoogleLogin}
          type="button"
          disabled={isLoading}
          className="w-full py-3.5 px-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-brandPrimary/30 font-semibold text-xs text-white flex items-center justify-center transition-all disabled:opacity-50"
        >
          <Compass size={16} className="mr-2 text-brandAccent animate-spin-slow" />
          Sign in with Google Account
        </button>

        {/* Footnote */}
        <p className="text-xs text-gray-400 text-center mt-6">
          Don't have an account?{' '}
          <Link href="/signup" onClick={clearError} className="text-brandPrimary hover:text-brandSecondary font-semibold transition-colors">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}