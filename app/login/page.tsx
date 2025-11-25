'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [countryCode, setCountryCode] = useState('+91');

  return (
    <main className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-12">
      <style>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-down {
          animation: fadeInDown 0.8s ease-out forwards;
        }

        .animate-slide-in-up {
          animation: slideInUp 0.8s ease-out forwards;
        }

        .input-glow:focus {
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.5), 0 0 0 2px rgba(59, 130, 246, 0.1);
        }

        .gradient-border {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.85)) padding-box,
                      linear-gradient(135deg, rgb(59, 130, 246), rgb(147, 51, 234)) border-box;
        }
      `}</style>

      <div className="w-full max-w-md">
        
        {/* Logo with Gradient Container */}
        <div className="flex justify-center mb-8 animate-fade-in-down">
          <div className="p-2 sm:p-3 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <img src="/Saubh.jpg" alt="Saubh Logo" className="h-10 sm:h-12 w-auto rounded-xl" />
          </div>
        </div>

        {/* Main Card with Gradient Border */}
        <div className="relative" style={{ animation: 'slideInUp 0.8s ease-out 0.2s forwards', opacity: 0 }}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur-xl opacity-20"></div>
          
          <div className="relative gradient-border border-2 rounded-3xl p-8 sm:p-10 backdrop-blur-md">
            
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-600 mb-8 text-sm sm:text-base">
              Enter your details to access your account
            </p>

            <form className="space-y-6">
              
              {/* WhatsApp & Country Code */}
              <div style={{ animation: 'slideInUp 0.8s ease-out 0.4s forwards', opacity: 0 }}>
                <label className="block text-gray-700 font-semibold mb-3 text-sm sm:text-base">
                  WhatsApp Number
                </label>
                <div className="flex gap-2">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="px-3 sm:px-4 py-3 border border-gray-200 rounded-xl bg-gradient-to-br from-gray-50 to-white focus:outline-none input-glow text-sm sm:text-base font-medium transition-all duration-300"
                  >
                    <option value="+91">🇮🇳 +91</option>
                    <option value="+1">🇺🇸 +1</option>
                    <option value="+44">🇬🇧 +44</option>
                    <option value="+86">🇨🇳 +86</option>
                  </select>
                  <input
                    type="tel"
                    placeholder="9876543210"
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-xl bg-gradient-to-br from-gray-50 to-white focus:outline-none input-glow text-sm sm:text-base transition-all duration-300"
                    maxLength={10}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div style={{ animation: 'slideInUp 0.8s ease-out 0.5s forwards', opacity: 0 }}>
                <label className="block text-gray-700 font-semibold mb-3 text-sm sm:text-base">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gradient-to-br from-gray-50 to-white focus:outline-none input-glow text-sm sm:text-base transition-all duration-300"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-lg sm:text-xl hover:scale-110 transition-transform duration-200"
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full mt-8 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:shadow-2xl text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg text-sm sm:text-base"
                style={{ animation: 'slideInUp 0.8s ease-out 0.6s forwards', opacity: 0 }}
              >
                Login
              </button>

            </form>

            {/* Forgot Password & Register Links */}
            <div className="mt-8 space-y-3 text-center">
              <p className="text-gray-600 text-sm sm:text-base">
                <Link href="/forgot-password" className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text hover:opacity-80 font-semibold transition-opacity">
                  Forgot Password?
                </Link>
              </p>
              <p className="text-gray-600 text-sm sm:text-base">
                Don't have an account?{' '}
                <Link href="/register" className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text hover:opacity-80 font-semibold transition-opacity">
                  Register here
                </Link>
              </p>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}
