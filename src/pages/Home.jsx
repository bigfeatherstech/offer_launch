import React, { useState } from 'react';
import logo from '../assets/logo2.png';

const Home = () => {
  const [showContactNumber, setShowContactNumber] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-4 sm:p-6 lg:p-8 xl:p-10 bg-white">
      {/* Header */}
      <header className="w-full max-w-7xl flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center gap-2 sm:gap-3 group">
          <div className="relative">
            <img
              src={logo}
              alt="Logo"
              className="w-10 h-10 sm:w-12 sm:h-12  transition-transform"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-lg sm:text-xl tracking-tighter leading-none whitespace-nowrap">
              OFFER WALE <span className="text-secondary">BABA</span>
            </span>
            <span className="text-[8px] sm:text-[9px] font-bold tracking-[0.2em] text-gray-400 uppercase whitespace-nowrap">
              Sell - Resell - Earn - Repeat
            </span>
          </div>
        </div>

        {/* Contact Button with Hover Effect */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Desktop Contact Button */}
          <div className="relative">
            <a
              href="tel:+919320001717"
              className="hidden sm:flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 bg-secondary text-dark rounded-full font-bold text-xs sm:text-sm shadow-lg shadow-secondary/20 hover:scale-105 transition-all"
              onMouseEnter={() => setShowContactNumber(true)}
              onMouseLeave={() => setShowContactNumber(false)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="sm:w-4 sm:h-4"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span className="whitespace-nowrap">Contact Support</span>
            </a>

            {/* Hover Number Tooltip */}
            {showContactNumber && (
              <div className="absolute top-full right-0 mt-2 bg-black/90 backdrop-blur-sm text-white px-4 py-3 rounded-xl shadow-2xl z-50 animate-fadeIn whitespace-nowrap">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="font-bold text-sm">Call Now:</span>
                </div>
                <div className="font-mono font-black text-lg tracking-wider mt-1">
                  +91 9320001717
                </div>
                <div className="text-[10px] text-gray-300 mt-1 font-medium">
                  24/7 Customer Support
                </div>
                {/* Arrow */}
                <div className="absolute -top-2 right-4 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-black/90"></div>
              </div>
            )}
          </div>

          {/* Mobile Contact Icon */}
          <a
            href="tel:+919320001717"
            className="sm:hidden flex items-center justify-center w-10 h-10 bg-secondary text-dark rounded-full font-bold shadow-lg shadow-secondary/20 hover:scale-105 transition-all"
            aria-label="Call Support"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center text-center w-full max-w-4xl py-6 sm:py-8 md:py-10 lg:py-12 px-4">
        {/* Coming Soon Badge */}
        <div className="mb-6 sm:mb-8 inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-gray-50 border border-gray-100 rounded-full shadow-sm">
          <span className="flex h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-secondary animate-ping"></span>
          <span className="text-[25px] sm:text-[20px] font-black uppercase tracking-widest text-black-500">
            Coming Soon
          </span>

        </div>

        {/* Logo Animation */}
        <div className="relative mb-6 sm:mb-8 md:mb-10">
          <div className="absolute inset-0 animate-pulse"></div>
          <img
            src={logo}
            alt="Offer Wale Baba"
            className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 animate-float"
          />
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-8xl font-black text-primary tracking-tight mb-4 sm:mb-6 leading-tight sm:leading-none">
          Something{" "}
          <span className="text-secondary italic mr-3 sm:mr-4">
            Epic
          </span>
          is in the works.
        </h1>


        {/* Description */}
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-500 font-medium leading-relaxed max-w-2xl mb-8 sm:mb-10 md:mb-12 px-4">
          We are building India's most interactive marketplace.
          Get ready for the best deals, unique gadgets, and a
          revolutionary reselling experience.
        </p>

        {/* Email Input Section */}
        <div className="w-full max-w-md sm:max-w-lg p-1.5 sm:p-2 bg-white rounded-3xl soft-shadow border border-gray-100 flex flex-col sm:flex-row gap-1.5 sm:gap-2">
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 bg-transparent px-4 py-3 sm:px-6 sm:py-4 rounded-2xl focus:outline-none font-medium text-gray-700 placeholder-gray-400 text-sm sm:text-base"
          />
          <button className="bg-secondary text-dark font-bold px-6 py-3 sm:px-8 sm:py-4 rounded-2xl hover:bg-secondary transition-all duration-300 text-sm sm:text-base whitespace-nowrap">
            Get Early Access
          </button>
        </div>

        {/* Joined Counter */}
        <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <div className="flex -space-x-2 sm:-space-x-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-gray-200 border-2 border-white"
              />
            ))}
          </div>
          <p className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-tighter text-center sm:text-left">
            Joined by 12,000+ people this week
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl border-t border-gray-100 pt-6 sm:pt-8 md:pt-10 pb-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-8">
          {/* Contact Info */}
          <div className="space-y-1 text-center md:text-left order-2 md:order-1">
            <p className="text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Urgent Inquiries
            </p>
            <a
              href="tel:+919320001717"
              className="text-lg sm:text-xl font-black text-primary hover:text-secondary transition-colors block"
            >
              +91 9320001717
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-6 sm:gap-8 md:gap-10 order-1 md:order-2">
            {[
              { value: "100%", label: "Authentic" },
              { value: "FREE", label: "Shipping" },
              { value: "SECURE", label: "Checkout" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-lg sm:text-xl font-black text-primary leading-none">
                  {stat.value}
                </p>
                <p className="text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase mt-0.5 sm:mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Social Media */}
          <div className="flex flex-col sm:flex-row sm:items-center flex-wrap gap-3">

            {/* Follow us text + arrow */}
            <div className="flex items-center gap-2 
                  text-[11px] sm:text-sm 
                  text-white/80">
              <span>Follow us on</span>
              <i className="fa-solid fa-arrow-right-long text-[10px] sm:text-xs" />
            </div>

            {/* Social Icons */}
            <div className="flex flex-wrap gap-2">
              {[
                { icon: "fa-whatsapp", color: "hover:bg-[#25D366]", label: "WhatsApp",   link: "https://wa.me/919320001717?text=Hello" },
                { icon: "fa-telegram", color: "hover:bg-[#0088cc]", label: "Telegram", link: "https://t.me/offerwalebaba" },
                { icon: "fa-instagram", color: "hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7]", label: "Instagram", link: "https://www.instagram.com/offer_wale_baba?igsh=aDBxZDA5NjNncHRu" },
                { icon: "fa-facebook", color: "hover:bg-[#1877F2]", label: "Facebook", link: "https://facebook.com/offerwalebaba" },
                { icon: "fa-youtube", color: "hover:bg-[#FF0000]", label: "YouTube", link: "https://youtube.com/@offerwalebaba" },
                { icon: "fa-threads", color: "hover:bg-[#000000]", label: "Threads", link: "https://threads.net/@offerwalebaba" },
                { icon: "fa-google", color: "hover:bg-[#4285F4]", label: "Google", link: "https://www.google.com" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2.5 sm:p-3 
          bg-white/5 border border-white/10 rounded-2xl
          hover:text-white hover:scale-110 hover:shadow-lg
          transition-all duration-300 ${social.color}`}
                  aria-label={social.label}
                >
                  <i className={`fa-brands ${social.icon} text-[16px] sm:text-[20px]`} />
                </a>
              ))}
            </div>

          </div>


        </div>

        {/* Copyright */}
        <p className="mt-8 sm:mt-10 md:mt-12 text-center text-[9px] sm:text-[10px] font-bold text-gray-300 uppercase tracking-[0.3em] sm:tracking-[0.4em] px-4">
          © 2026 Offer Wale Baba Group
        </p>
      </footer>

      {/* Responsive CSS */}
      <style jsx>{`
        @media (max-width: 640px) {
          .soft-shadow {
            box-shadow: 0 10px 30px -12px rgba(0, 0, 0, 0.08);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Home;