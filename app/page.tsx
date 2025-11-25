import ProfileIcon from './components/ProfileIcon';

export default function Home() {
  return (
    <main className="w-full overflow-hidden">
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
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 30px rgba(59, 130, 246, 0.6), 0 0 60px rgba(168, 85, 247, 0.3);
          }
          50% {
            box-shadow: 0 0 50px rgba(59, 130, 246, 0.9), 0 0 100px rgba(168, 85, 247, 0.5);
          }
        }
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }
        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }
        @keyframes bounce-in {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            opacity: 1;
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes rotateIn {
          from {
            opacity: 0;
            transform: rotate(-10deg) scale(0.9);
          }
          to {
            opacity: 1;
            transform: rotate(0) scale(1);
          }
        }
        @keyframes gradientShift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-fade-in-down {
          animation: fadeInDown 1s ease-out;
        }
        .animate-fade-in-up {
          animation: fadeInUp 1s ease-out;
        }
        .animate-slide-in-left {
          animation: slideInLeft 1s ease-out;
        }
        .animate-slide-in-right {
          animation: slideInRight 1s ease-out;
        }
        .glow-effect {
          animation: pulse-glow 2.5s infinite;
        }
        .float-animation {
          animation: float 3s ease-in-out infinite;
        }
        .shimmer-effect {
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 1000px 100%;
          animation: shimmer 2s infinite;
        }
        .bounce-animation {
          animation: bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        .rotate-in {
          animation: rotateIn 0.8s ease-out;
        }
        .gradient-shift {
          background-size: 200% 200%;
          animation: gradientShift 8s ease infinite;
        }
        .card-hover {
          transition: all 0.4s cubic-bezier(0.23, 1, 0.320, 1);
        }
        .card-hover:hover {
          transform: translateY(-15px) scale(1.02);
        }
        .glass-effect {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .neon-text {
          text-shadow: 0 0 10px rgba(59, 130, 246, 0.5), 0 0 20px rgba(168, 85, 247, 0.3);
        }
        @keyframes navbar-glow {
          0% { box-shadow: 0 4px 15px rgba(59, 130, 246, 0.1); }
          50% { box-shadow: 0 4px 25px rgba(147, 51, 234, 0.2); }
          100% { box-shadow: 0 4px 15px rgba(59, 130, 246, 0.1); }
        }
        @keyframes button-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        .navbar-glow { animation: navbar-glow 3s ease-in-out infinite; }
        .button-bounce { animation: button-bounce 2s ease-in-out infinite; }
      `}</style>

      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 shadow-2xl sticky top-0 z-50 border-b border-blue-100/30 backdrop-blur-xl bg-white/70 navbar-glow">
        <div className="flex items-center gap-3 hover:scale-110 transition-transform duration-300 cursor-pointer float-animation group">
          <div className="p-2 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-xl shadow-lg transform group-hover:rotate-12 group-hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
            <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <img src="/Saubh.jpg" alt="Saubh Logo" className="h-10 w-auto relative z-10" />
          </div>
          <span className="hidden sm:block font-black text-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">Saubh</span>
        </div>

        <div className="hidden md:flex gap-12 font-semibold text-lg">
          {['CRM', 'Tools', 'Service', 'Mart'].map((item, idx) => (
            <a key={item} href="#" className="text-gray-700 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:bg-clip-text transition-all duration-300 relative group px-3 py-1.5 rounded-lg hover:bg-blue-50 hover:shadow-md">
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 group-hover:w-full transition-all duration-700 rounded-full"></span>
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          {/* Profile icon rotates automatically and on click */}
          <ProfileIcon />

          <a
            href="/login"
            className="group relative px-6 py-2.5 rounded-full font-bold text-white transition-all duration-300 overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 button-bounce"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 transition-all duration-500 group-hover:scale-110"></span>
            <span className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-all duration-500"></span>
            <span className="relative z-10">Login</span>
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="px-4 sm:px-6 py-12 sm:py-20 text-center bg-gradient-to-b from-white via-blue-50/50 to-purple-50 relative overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '0.5s'}}></div>
        
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="animate-fade-in-down mb-8 inline-block px-8 py-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full border-2 border-blue-300 shadow-lg transform hover:scale-110 transition-transform duration-300">
            <span className="text-sm font-black text-blue-700">🚀 Transform Your Brand Today</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black max-w-5xl mx-auto leading-tight bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-8 animate-fade-in-down neon-text">
            No Business Without a Brand. <br />
            <span className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl">No Brand Without Trust</span>
          </h1>

          <div className="animate-fade-in-up flex justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 text-base sm:text-lg font-bold text-gray-700 bg-yellow-100 px-4 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg">
              <span className="text-2xl sm:text-3xl">⭐⭐⭐⭐⭐</span>
              <span className="text-yellow-800">4.9/5 Rating</span>
            </div>
          </div>

          <p className="mt-8 text-lg sm:text-xl md:text-2xl text-gray-900 max-w-3xl mx-auto font-black animate-fade-in-up">
            Saubh converts social proof into <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text font-black">organic leads</span>.
          </p>

          <div className="animate-fade-in-up mt-12 sm:mt-20 mx-auto max-w-2xl">
            <div className="rounded-3xl shadow-2xl overflow-hidden transform hover:scale-105 transition-all duration-500 border-4 border-blue-300 glow-effect bounce-animation">
              <img
                src="/hero.jpg"
                alt="Customer Reviews - Five Star Rating and Positive Feedback"
                className="w-full h-48 sm:h-64 md:h-80 object-cover"
              />
            </div>
          </div>

          <div className="animate-fade-in-up mt-10 sm:mt-14 max-w-3xl mx-auto px-2">
            <p className="text-base sm:text-lg md:text-xl text-gray-800 leading-relaxed font-semibold">
              Your brand is more than a logo — in this digital economy, consumers trust their peers 
              <span className="block text-3xl font-black text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text my-3">93% more</span> 
              than traditional advertising. Saubh helps businesses transform authentic 
              <span className="inline-block mx-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 rounded-full font-bold shadow-md">UGC</span> 
              and people-to-people 
              <span className="inline-block mx-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-purple-200 text-purple-800 rounded-full font-bold shadow-md">DMA</span> 
              into 
              <span className="block mt-3 text-2xl font-black text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">4X–12X higher organic reach at 60% lower cost</span>
            </p>
          </div>
        </div>
      </section>

      {/* SHIFT IS HAPPENING SECTION */}
      <section className="px-4 sm:px-6 py-12 sm:py-20 max-w-5xl mx-auto">
        <div className="bg-gradient-to-br from-white via-blue-50/40 to-purple-50/40 rounded-4xl p-8 md:p-16 shadow-2xl border-l-8 border-gradient-to-b from-blue-600 to-purple-600 backdrop-blur-sm transform hover:shadow-3xl transition-shadow duration-500 card-hover">
          <div className="inline-block px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-bold mb-8 text-lg shadow-lg transform hover:scale-110 transition-transform duration-300">💡 Industry Insight</div>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mb-4 bg-gradient-to-r from-blue-900 to-purple-900 bg-clip-text text-transparent">Stop Paying for Ads People Ignore</h2>
          <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text mb-12">The Shift Is Happening</h3>

          <p className="text-gray-900 mb-8 leading-relaxed text-base sm:text-lg md:text-xl font-bold">
            Traditional advertising is dying. People use ad blockers. They skip commercials. They don't trust brands who shout at them.
          </p>

          <p className="font-black mb-6 text-gray-900 text-xl">But they trust:</p>

          <ul className="space-y-6 text-gray-900">
            {[
              { emoji: '👤', text: 'The individual who genuinely loves your product' },
              { emoji: '🤝', text: 'The people who solved a problem with your service' },
              { emoji: '⭐', text: 'The local influencer whose taste they respect' }
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-4 text-base sm:text-lg transform hover:translate-x-3 transition-all duration-300 cursor-pointer group bg-white/50 p-3 rounded-lg hover:bg-white hover:shadow-lg">
                <span className="text-4xl sm:text-5xl transform group-hover:scale-125 transition-transform duration-300 inline-block">{item.emoji}</span>
                <span className="font-bold pt-1 text-sm sm:text-base">{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHAT SAUBH GIVES */}
      <section className="px-4 sm:px-6 py-12 sm:py-20 bg-gradient-to-b from-slate-50 via-blue-50/30 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 animate-fade-in-down">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mb-4 leading-tight bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Saubh gives you</h2>
            <p className="text-gray-600 font-bold text-base sm:text-lg">Everything you need to scale faster</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🚀", title: "Scalability", text: "Content creation without hiring agencies", color: "from-blue-600 to-cyan-600", delay: "0s" },
              { icon: "✨", title: "Authenticity", text: "Real voices without begging for reviews", color: "from-purple-600 to-pink-600", delay: "0.1s" },
              { icon: "📊", title: "Transparency", text: "Measurable results with real analytics", color: "from-green-600 to-emerald-600", delay: "0.2s" },
              { icon: "💰", title: "ROI", text: "Results that actually make sense", color: "from-orange-600 to-red-600", delay: "0.3s" },
            ].map((item, i) => (
              <div key={i} className={`p-6 sm:p-8 bg-gradient-to-br ${item.color} shadow-xl rounded-2xl transform hover:scale-105 transition-all duration-500 hover:shadow-2xl group cursor-pointer card-hover animate-fade-in-up`} style={{ animationDelay: item.delay }}>
                <div className="text-4xl sm:text-5xl mb-3 sm:mb-4 transform group-hover:scale-110 transition-transform duration-500 inline-block">{item.icon}</div>
                <h3 className="text-white font-black text-lg sm:text-xl mb-2">{item.title}</h3>
                <p className="text-white/90 font-semibold text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-black text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-fade-in-down">Real Results from Real Businesses</h2>
        <p className="text-center text-gray-600 font-bold text-lg mb-16 animate-fade-in-up">See how we've helped businesses like yours</p>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { plan: 'Growth Plan', company: 'D2C Skincare Brand (Mumbai)', colors: 'from-blue-600 to-cyan-600 from-white to-blue-50', border: 'border-blue-600', icon: '📱', icon2: '📈', generated: '87 authentic reviews + 45 video testimonials', result: '340% increase in organic traffic, ₹12.4 lakhs in attributed sales', roi: '9.5x', roimap: 'from-blue-600 to-purple-600' },
            { plan: 'Starter Plan', company: 'Local Restaurant Chain (Delhi NCR)', colors: 'from-green-600 to-emerald-600 from-white to-green-50', border: 'border-green-600', icon: '🎥', icon2: '👥', generated: '32 food review videos + 150+ social media posts', result: '28% increase in weekend footfall, 4.2★ to 4.7★ rating improvement', roi: '11.2x', roimap: 'from-green-600 to-blue-600' },
            { plan: 'Enterprise Plan', company: 'Tech Startup (Bangalore)', colors: 'from-purple-600 to-pink-600 from-white to-purple-50', border: 'border-purple-600', icon: '🤖', icon2: '💡', generated: '200+ tutorial videos + 500+ micro-reviews', result: '56% reduction in CAC, 2.3x increase in demo requests', roi: '14.8x', roimap: 'from-purple-600 to-pink-600' }
          ].map((item, idx) => (
            <div key={idx} className={`p-10 bg-gradient-to-br ${item.colors} shadow-2xl rounded-3xl border-t-8 ${item.border} transform hover:scale-110 transition-all duration-500 hover:shadow-3xl group cursor-pointer card-hover animate-fade-in-up`}>
              <div className={`inline-block px-5 py-3 bg-gradient-to-r ${item.colors.split(' ')[0]} text-white font-black rounded-full mb-6 text-sm shadow-lg transform group-hover:rotate-3 transition-transform duration-300`}>{item.plan}</div>
              <h3 className="font-black text-2xl text-gray-900 mb-6">{item.company}</h3>
              <div className="mt-6 text-gray-800 space-y-4 text-base">
                <div className="flex items-start gap-3 group/item">
                  <span className="text-3xl transform group-hover/item:scale-150 transition-transform duration-300">{item.icon}</span>
                  <span><b>Generated:</b> {item.generated}</span>
                </div>
                <div className="flex items-start gap-3 group/item">
                  <span className="text-3xl transform group-hover/item:scale-150 transition-transform duration-300">{item.icon2}</span>
                  <span><b>Result:</b> {item.result}</span>
                </div>
                <div className={`text-4xl font-black text-transparent bg-gradient-to-r ${item.roimap} bg-clip-text pt-4 neon-text`}>ROI: {item.roi} 🎯</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="px-6 py-20 bg-gradient-to-b from-white via-purple-50/20 to-blue-50/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-center mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-fade-in-down">Value for Your Money</h2>
          <p className="text-center text-gray-600 font-bold text-lg mb-16 animate-fade-in-up">Simple, transparent pricing for every stage</p>

          <div className="grid md:grid-cols-3 gap-10 mb-20">
            {/* Starter */}
            <div className="p-12 bg-white shadow-2xl rounded-3xl transform hover:scale-105 transition-all duration-500 border-t-6 border-blue-500 hover:shadow-3xl group card-hover">
              <div className="text-6xl mb-6 transform group-hover:scale-150 transition-transform duration-500 inline-block">🎯</div>
              <h3 className="font-black text-4xl mb-4 text-gray-900">Starter</h3>
              <p className="text-5xl font-black text-blue-600 mb-10">₹4,999<span className="text-xl text-gray-500">/mo</span></p>
              <ul className="text-gray-800 text-lg space-y-4 mb-8 font-bold">
                <li className="flex items-center gap-3 transform group-hover:translate-x-3 transition-transform duration-300"><span className="text-2xl">✨</span> 10 creator collabs</li>
                <li className="flex items-center gap-3 transform group-hover:translate-x-3 transition-transform duration-300"><span className="text-2xl">✨</span> 15 UGC pieces</li>
                <li className="flex items-center gap-3 transform group-hover:translate-x-3 transition-transform duration-300"><span className="text-2xl">✨</span> Basic DSMA x3</li>
                <li className="flex items-center gap-3 transform group-hover:translate-x-3 transition-transform duration-300"><span className="text-2xl">✨</span> Analytics</li>
              </ul>
              <button className="w-full py-4 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 transition-all duration-300 transform hover:scale-105">Get Started</button>
            </div>

            {/* Growth - Featured */}
            <div className="p-12 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 shadow-2xl rounded-3xl transform hover:scale-110 transition-all duration-500 border-t-6 border-yellow-400 hover:shadow-3xl relative -mt-8 md:mt-0 group card-hover">
              <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-orange-400 text-blue-900 px-10 py-3 rounded-full font-black text-sm shadow-2xl">⭐ MOST POPULAR ⭐</div>
              <div className="text-6xl mb-6 transform group-hover:scale-150 transition-transform duration-500 inline-block">👑</div>
              <h3 className="font-black text-4xl mb-4 text-white">Growth</h3>
              <p className="text-5xl font-black text-yellow-300 mb-10">₹12,999<span className="text-xl text-blue-100">/mo</span></p>
              <ul className="text-blue-50 text-lg space-y-4 mb-8 font-bold">
                <li className="flex items-center gap-3 transform group-hover:translate-x-3 transition-transform duration-300"><span className="text-2xl">✨</span> 30 creator collabs</li>
                <li className="flex items-center gap-3 transform group-hover:translate-x-3 transition-transform duration-300"><span className="text-2xl">✨</span> 50 UGC pieces</li>
                <li className="flex items-center gap-3 transform group-hover:translate-x-3 transition-transform duration-300"><span className="text-2xl">✨</span> Advanced DSMA</li>
                <li className="flex items-center gap-3 transform group-hover:translate-x-3 transition-transform duration-300"><span className="text-2xl">✨</span> A/B testing</li>
                <li className="flex items-center gap-3 transform group-hover:translate-x-3 transition-transform duration-300"><span className="text-2xl">✨</span> Account manager</li>
              </ul>
              <button className="w-full py-4 bg-yellow-400 text-blue-900 font-black rounded-xl hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105">Get Started Now</button>
            </div>

            {/* Enterprise */}
            <div className="p-12 bg-white shadow-2xl rounded-3xl transform hover:scale-105 transition-all duration-500 border-t-6 border-purple-600 hover:shadow-3xl group card-hover">
              <div className="text-6xl mb-6 transform group-hover:scale-150 transition-transform duration-500 inline-block">👑</div>
              <h3 className="font-black text-4xl mb-4 text-gray-900">Enterprise</h3>
              <p className="text-5xl font-black text-purple-600 mb-10">Custom<span className="text-xl text-gray-500 block">Pricing</span></p>
              <ul className="text-gray-800 text-lg space-y-4 mb-8 font-bold">
                <li className="flex items-center gap-3 transform group-hover:translate-x-3 transition-transform duration-300"><span className="text-2xl">✨</span> Unlimited</li>
                <li className="flex items-center gap-3 transform group-hover:translate-x-3 transition-transform duration-300"><span className="text-2xl">✨</span> White-label</li>
                <li className="flex items-center gap-3 transform group-hover:translate-x-3 transition-transform duration-300"><span className="text-2xl">✨</span> API access</li>
                <li className="flex items-center gap-3 transform group-hover:translate-x-3 transition-transform duration-300"><span className="text-2xl">✨</span> Custom AI</li>
                <li className="flex items-center gap-3 transform group-hover:translate-x-3 transition-transform duration-300"><span className="text-2xl">✨</span> Web3</li>
              </ul>
              <button className="w-full py-4 bg-purple-600 text-white font-black rounded-xl hover:bg-purple-700 transition-all duration-300 transform hover:scale-105">Contact Sales</button>
            </div>
          </div>

          <div className="mt-20 p-10 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 border-4 border-yellow-400 rounded-3xl max-w-4xl mx-auto text-center shadow-2xl transform hover:scale-105 transition-transform duration-500 glow-effect">
            <p className="text-white text-2xl md:text-3xl leading-relaxed font-black">
              <span className="text-yellow-300 text-4xl block mb-4">🎁 ROI GUARANTEE 🎁</span>
              Most clients see <span className="text-yellow-300 text-3xl">300-500% ROI</span> within 90 days or we work with you until you do!
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-16 bg-gradient-to-r from-gray-900 via-gray-800 to-black text-gray-300">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Brand Column */}
            <div className="animate-fade-in-up">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg">
                  <img src="/Saubh.jpg" alt="Saubh" className="h-8 w-auto" />
                </div>
                <span className="font-black text-lg text-white">Saubh</span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">Transform social proof into organic leads with authentic UGC & DMA</p>
            </div>

            {/* Product Links */}
            <div className="animate-fade-in-up" style={{animationDelay: '0.1s'}}>
              <h4 className="font-black text-white mb-4 text-sm uppercase tracking-wider">Product</h4>
              <ul className="space-y-2 text-sm">
                {['Features', 'Pricing', 'CRM', 'Tools'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 font-medium">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div className="animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              <h4 className="font-black text-white mb-4 text-sm uppercase tracking-wider">Company</h4>
              <ul className="space-y-2 text-sm">
                {['About', 'Careers', 'Contact', 'Blog'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 font-medium">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div className="animate-fade-in-up" style={{animationDelay: '0.3s'}}>
              <h4 className="font-black text-white mb-4 text-sm uppercase tracking-wider">Connect</h4>
              <div className="flex gap-4">
                {[
                  { icon: '🔗', label: 'LinkedIn' },
                  { icon: '📘', label: 'Facebook' },
                  { icon: '📷', label: 'Instagram' },
                  { icon: '𝕏', label: 'Twitter' }
                ].map((social) => (
                  <a key={social.label} href="#" className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-all duration-300 transform hover:scale-110 text-lg" title={social.label}>
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-700 pt-8">
            {/* Bottom Info */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
              <p className="text-sm text-gray-400">
                © 2025 Saubh Tech Private Limited. Made in India 🇮🇳
              </p>
              <div className="flex gap-6 text-sm">
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

    </main>
  );
}