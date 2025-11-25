'use client';

import Link from 'next/link';

export default function Register() {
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

        .gradient-border {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.85)) padding-box,
                      linear-gradient(135deg, rgb(59, 130, 246), rgb(147, 51, 234)) border-box;
        }

        .pulse-glow {
          animation: pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(34, 197, 94, 0.3), 0 0 40px rgba(34, 197, 94, 0.1);
          }
          50% {
            box-shadow: 0 0 30px rgba(34, 197, 94, 0.5), 0 0 60px rgba(34, 197, 94, 0.2);
          }
        }
      `}</style>

      <div className="w-full max-w-sm mx-auto">
        
        {/* Logo with Gradient Container */}
        <div className="flex justify-center mb-10 animate-fade-in-down">
          <div className="p-3 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <img src="/Saubh.jpg" alt="Saubh Logo" className="h-12 w-auto rounded-xl" />
          </div>
        </div>

        {/* Main Card with Gradient Border */}
        <div className="relative" style={{ animation: 'slideInUp 0.8s ease-out 0.2s forwards', opacity: 0 }}>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur-xl opacity-20"></div>
          
          <div className="relative gradient-border border-2 rounded-3xl p-6 sm:p-8 backdrop-blur-md">
            
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent text-center mb-2">
              Join Us
            </h1>
            <p className="text-gray-600 text-center mb-8 text-sm sm:text-base">
              Create your account in minutes
            </p>

            <div className="space-y-6">
              
              {/* Description */}
              <div style={{ animation: 'slideInUp 0.8s ease-out 0.4s forwards', opacity: 0 }}>
                <p className="text-gray-700 text-center text-base sm:text-lg font-medium">
                  📱 WhatsApp your Full Name to
                </p>
              </div>

              {/* WhatsApp Button */}
              <div style={{ animation: 'slideInUp 0.8s ease-out 0.5s forwards', opacity: 0 }}>
                <a
                  href="https://wa.me/918800607598"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-gradient-to-r from-green-500 via-emerald-500 to-green-600 hover:shadow-2xl text-white font-bold py-4 px-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg text-center text-sm sm:text-base hover:via-emerald-600 pulse-glow"
                >
                  💬 Message +918800607598
                </a>
              </div>

              {/* Instructions */}
              <div style={{ animation: 'slideInUp 0.8s ease-out 0.6s forwards', opacity: 0 }}>
                <p className="text-gray-600 text-center text-sm sm:text-base">
                  To receive your login password
                </p>
              </div>

              {/* Divider */}
              <div style={{ animation: 'slideInUp 0.8s ease-out 0.7s forwards', opacity: 0 }}>
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                  <span className="text-gray-500 text-xs sm:text-sm font-medium">or</span>
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                </div>
              </div>

              {/* Benefits Section */}
              <div style={{ animation: 'slideInUp 0.8s ease-out 0.8s forwards', opacity: 0 }} className="space-y-3">
                <p className="text-gray-700 font-semibold text-sm sm:text-base">Why join Saubh?</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 text-lg">✓</span>
                    <span className="text-gray-600 text-sm sm:text-base">Seamless team management</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 text-lg">✓</span>
                    <span className="text-gray-600 text-sm sm:text-base">Real-time communication</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 text-lg">✓</span>
                    <span className="text-gray-600 text-sm sm:text-base">24/7 support access</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Login Link */}
            <div style={{ animation: 'slideInUp 0.8s ease-out 0.9s forwards', opacity: 0 }} className="mt-8 text-center">
              <p className="text-gray-600 text-sm sm:text-base">
                Already have an account?{' '}
                <Link href="/login" className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text hover:opacity-80 font-semibold transition-opacity">
                  Login here
                </Link>
              </p>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}
