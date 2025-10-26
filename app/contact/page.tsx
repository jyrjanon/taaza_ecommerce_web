"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import {
  Drumstick,
  Sun,
  Moon,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  User,
  MessageSquare,
  Facebook,
  Instagram,
  Twitter,
  CheckCircle,
  AlertCircle,
  Loader2,
  Heart,
  ShoppingCart,
  Users,
} from "lucide-react";

// Reuse Header component
function Header({
  theme,
  toggleTheme,
  mounted,
}: {
  theme: string | undefined;
  toggleTheme: () => void;
  mounted: boolean;
}) {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg shadow-md border-b border-white/20 dark:border-gray-700/50 font-sans">
      <nav className="container mx-auto flex items-center justify-between p-4">
        <a href="/" className="flex items-center space-x-2">
          <Drumstick className="h-7 w-7 text-red-600" />
          <span className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
            Taaza
          </span>
        </a>

        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-500 transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}

          {mounted && (
            <button
              onClick={toggleTheme}
              className={`relative w-14 h-8 flex items-center rounded-full p-1 transition-all duration-300 ${
                theme === "light" ? "bg-gray-300/50" : "bg-red-600/70"
              } backdrop-blur-sm border border-white/20 shadow-inner`}
              aria-label="Toggle theme"
            >
              <span
                className={`absolute w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300 ${
                  theme === "dark" ? "translate-x-6" : "translate-x-0"
                } flex items-center justify-center`}
              >
                {theme === "light" ? (
                  <Moon className="h-4 w-4 text-gray-700" />
                ) : (
                  <Sun className="h-4 w-4 text-yellow-500" />
                )}
              </span>
            </button>
          )}

          <a
            href="/#app-download-section"
            className="bg-red-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-red-700 transition-all duration-200 shadow-sm"
          >
            Order Now
          </a>
        </div>

        {/* Mobile - Only show theme toggle (no hamburger menu) */}
        <div className="md:hidden flex items-center">
          {mounted && (
            <button
              onClick={toggleTheme}
              className={`relative w-14 h-8 flex items-center rounded-full p-1 transition-all duration-300 ${
                theme === "light" ? "bg-gray-300/50" : "bg-red-600/70"
              } backdrop-blur-sm border border-white/20 shadow-inner`}
              aria-label="Toggle theme"
            >
              <span
                className={`absolute w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300 ${
                  theme === "dark" ? "translate-x-6" : "translate-x-0"
                } flex items-center justify-center`}
              >
                {theme === "light" ? (
                  <Moon className="h-4 w-4 text-gray-700" />
                ) : (
                  <Sun className="h-4 w-4 text-yellow-500" />
                )}
              </span>
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}

export default function ContactPage() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const pathname = usePathname();
  
  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [focusedField, setFocusedField] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Scroll animation effect
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in");
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll(".scroll-animate");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [mounted]);

  const toggleTheme = () => {
    const currentTheme = resolvedTheme || theme;
    const newTheme = currentTheme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("loading");

    // Simulate API call
    setTimeout(() => {
      setFormStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
      
      // Reset status after 5 seconds
      setTimeout(() => setFormStatus("idle"), 5000);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      details: ["+91 98765 43210", "+91 98765 43211"],
      color: "bg-blue-500",
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      details: ["hello@taaza.com", "support@taaza.com"],
      color: "bg-red-500",
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Address",
      details: ["123 Fresh Street", "Mumbai, Maharashtra 400001"],
      color: "bg-green-500",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Working Hours",
      details: ["Mon - Sat: 6 AM - 10 PM", "Sunday: 6 AM - 6 PM"],
      color: "bg-orange-500",
    },
  ];

  return (
    <>
      <style jsx global>{`
        @keyframes floatOrb {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        @keyframes floatParticle {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(50px);
            opacity: 0;
          }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .scroll-animate {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .scroll-animate.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
        .scroll-animate:nth-child(1) { transition-delay: 0s; }
        .scroll-animate:nth-child(2) { transition-delay: 0.1s; }
        .scroll-animate:nth-child(3) { transition-delay: 0.2s; }
        .scroll-animate:nth-child(4) { transition-delay: 0.3s; }
      `}</style>

      <div className="flex flex-col min-h-screen transition-colors duration-300 relative overflow-hidden bg-gray-50 dark:bg-gray-950">
        {/* Animated Background Elements */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div 
            className="absolute top-20 left-10 w-72 h-72 bg-red-400/20 dark:bg-red-600/10 rounded-full blur-3xl"
            style={{ animation: "floatOrb 20s ease-in-out infinite" }}
          />
          <div 
            className="absolute top-1/3 right-20 w-96 h-96 bg-orange-300/20 dark:bg-orange-500/10 rounded-full blur-3xl"
            style={{ animation: "floatOrb 25s ease-in-out infinite 5s" }}
          />
          <div 
            className="absolute bottom-20 left-1/4 w-80 h-80 bg-pink-300/20 dark:bg-pink-600/10 rounded-full blur-3xl"
            style={{ animation: "floatOrb 30s ease-in-out infinite 10s" }}
          />
          
          {[...Array(8)].map((_, i) => {
            // Use stable values based on index to prevent hydration errors
            const positions = [12, 28, 45, 63, 18, 72, 38, 85];
            const durations = [18, 22, 19, 24, 16, 21, 23, 20];
            const delays = [0, 1.2, 2.5, 0.8, 3.1, 1.8, 4.2, 2.1];
            
            return (
              <div
                key={i}
                className="absolute w-2 h-2 bg-red-500/30 dark:bg-red-400/20 rounded-full"
                style={{
                  left: `${positions[i]}%`,
                  animation: `floatParticle ${durations[i]}s linear infinite`,
                  animationDelay: `${delays[i]}s`,
                }}
              />
            );
          })}
          
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-red-50/5 dark:via-red-900/5 to-transparent" />
        </div>

        {/* Header */}
        <div className="relative z-10">
          <Header theme={resolvedTheme || theme} toggleTheme={toggleTheme} mounted={mounted} />
        </div>

        {/* Mobile Bottom Navigation Bar */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 shadow-lg">
          <div className="grid grid-cols-4 gap-1 px-2 py-2">
            {[{ name: "Home", href: "/" },
              { name: "Shop", href: "/shop" },
              { name: "About Us", href: "/about" },
              { name: "Contact", href: "/contact" }].map((link) => {
              const isActive = pathname === link.href;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400' 
                      : 'text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  {link.name === 'Home' && <Users className="h-5 w-5 mb-1" />}
                  {link.name === 'Shop' && <ShoppingCart className="h-5 w-5 mb-1" />}
                  {link.name === 'About Us' && <Heart className="h-5 w-5 mb-1" />}
                  {link.name === 'Contact' && <Phone className="h-5 w-5 mb-1" />}
                  <span className="text-xs font-medium">{link.name}</span>
                </a>
              );
            })}
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-grow relative z-10 pb-20 md:pb-0">
          {/* Hero Section */}
          <section className="container mx-auto px-4 py-16 md:py-24">
            <div className="text-center scroll-animate mb-12">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Get in <span className="text-red-600">Touch</span>
              </h1>
              <p className="text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
                Have a question or feedback? We'd love to hear from you. Our team is here to help!
              </p>
            </div>

            {/* Contact Info Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="scroll-animate bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
                >
                  <div className={`${info.color} w-14 h-14 rounded-full flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {info.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {info.title}
                  </h3>
                  {info.details.map((detail, i) => (
                    <p key={i} className="text-gray-600 dark:text-gray-400 text-sm">
                      {detail}
                    </p>
                  ))}
                </div>
              ))}
            </div>

            {/* Contact Form & Map Section */}
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="scroll-animate">
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                    Send us a Message
                  </h2>

                  {formStatus === "success" && (
                    <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="text-green-800 dark:text-green-200 font-semibold">
                          Message sent successfully!
                        </p>
                        <p className="text-green-700 dark:text-green-300 text-sm">
                          We'll get back to you within 24 hours.
                        </p>
                      </div>
                    </div>
                  )}

                  {formStatus === "error" && (
                    <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                      <div>
                        <p className="text-red-800 dark:text-red-200 font-semibold">
                          Oops! Something went wrong.
                        </p>
                        <p className="text-red-700 dark:text-red-300 text-sm">
                          Please try again later.
                        </p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name Input */}
                    <div className="relative">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Your Name *
                      </label>
                      <div className="relative">
                        <User className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-200 ${
                          focusedField === "name" ? "text-red-600" : "text-gray-400"
                        }`} />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          onFocus={() => setFocusedField("name")}
                          onBlur={() => setFocusedField(null)}
                          required
                          className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20 outline-none transition-all duration-200 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                          placeholder="John Doe"
                        />
                      </div>
                    </div>

                    {/* Email Input */}
                    <div className="relative">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-200 ${
                          focusedField === "email" ? "text-red-600" : "text-gray-400"
                        }`} />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          onFocus={() => setFocusedField("email")}
                          onBlur={() => setFocusedField(null)}
                          required
                          className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20 outline-none transition-all duration-200 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    {/* Phone Input */}
                    <div className="relative">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-200 ${
                          focusedField === "phone" ? "text-red-600" : "text-gray-400"
                        }`} />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          onFocus={() => setFocusedField("phone")}
                          onBlur={() => setFocusedField(null)}
                          className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20 outline-none transition-all duration-200 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>

                    {/* Subject Input */}
                    <div className="relative">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Subject *
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20 outline-none transition-all duration-200 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                        placeholder="How can we help?"
                      />
                    </div>

                    {/* Message Textarea */}
                    <div className="relative">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Message *
                      </label>
                      <div className="relative">
                        <MessageSquare className={`absolute left-3 top-3 w-5 h-5 transition-colors duration-200 ${
                          focusedField === "message" ? "text-red-600" : "text-gray-400"
                        }`} />
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          onFocus={() => setFocusedField("message")}
                          onBlur={() => setFocusedField(null)}
                          required
                          rows={5}
                          className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20 outline-none transition-all duration-200 bg-white dark:bg-gray-900 text-gray-900 dark:text-white resize-none"
                          placeholder="Tell us more about your query..."
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={formStatus === "loading"}
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                      {formStatus === "loading" ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>

              {/* Map & Additional Info */}
              <div className="scroll-animate space-y-6">
                {/* SVG Map Illustration */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 overflow-hidden">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                    Visit Our Store
                  </h3>
                  
                  {/* Animated SVG Map */}
                  <div className="relative">
                    <svg viewBox="0 0 400 300" className="w-full h-auto">
                      {/* Map Background */}
                      <rect width="400" height="300" fill="#f3f4f6" className="dark:fill-gray-700"/>
                      
                      {/* Roads */}
                      <line x1="0" y1="150" x2="400" y2="150" stroke="#d1d5db" strokeWidth="20" className="dark:stroke-gray-600"/>
                      <line x1="200" y1="0" x2="200" y2="300" stroke="#d1d5db" strokeWidth="20" className="dark:stroke-gray-600"/>
                      
                      {/* Buildings */}
                      <rect x="50" y="50" width="80" height="60" fill="#9ca3af" opacity="0.6"/>
                      <rect x="270" y="50" width="80" height="60" fill="#9ca3af" opacity="0.6"/>
                      <rect x="50" y="190" width="80" height="60" fill="#9ca3af" opacity="0.6"/>
                      <rect x="270" y="190" width="80" height="60" fill="#9ca3af" opacity="0.6"/>
                      
                      {/* Our Store (Red Building) */}
                      <rect x="230" y="180" width="60" height="80" fill="#DC2626" opacity="0.9"/>
                      <rect x="235" y="185" width="50" height="70" fill="#EF4444" opacity="0.8"/>
                      
                      {/* Store Sign */}
                      <rect x="240" y="190" width="40" height="15" fill="#ffffff" opacity="0.9"/>
                      <text x="260" y="201" fontSize="8" fill="#DC2626" textAnchor="middle" fontWeight="bold">TAAZA</text>
                      
                      {/* Location Pin with Animation */}
                      <g className="animate-bounce">
                        <ellipse cx="260" cy="285" rx="8" ry="3" fill="#DC2626" opacity="0.3"/>
                        <path d="M 260 220 L 250 250 L 260 270 L 270 250 Z" fill="#DC2626"/>
                        <circle cx="260" cy="235" r="8" fill="#ffffff"/>
                        <circle cx="260" cy="235" r="4" fill="#DC2626"/>
                      </g>
                      
                      {/* Trees */}
                      <circle cx="100" cy="280" r="12" fill="#22c55e" opacity="0.6"/>
                      <circle cx="300" cy="20" r="12" fill="#22c55e" opacity="0.6"/>
                      
                      {/* Sparkles */}
                      <circle cx="240" cy="170" r="3" fill="#FCD34D">
                        <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite"/>
                      </circle>
                      <circle cx="280" cy="170" r="3" fill="#FCD34D">
                        <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/>
                      </circle>
                    </svg>
                  </div>

                  <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                    <p className="text-red-800 dark:text-red-200 font-medium mb-2">
                      📍 Find us at:
                    </p>
                    <p className="text-red-700 dark:text-red-300 text-sm">
                      123 Fresh Street, Andheri West<br />
                      Mumbai, Maharashtra 400001
                    </p>
                  </div>
                </div>

                {/* Social Media */}
                <div className="bg-gradient-to-br from-red-600 to-orange-600 rounded-2xl shadow-2xl p-8 text-white">
                  <h3 className="text-2xl font-bold mb-4">
                    Connect With Us
                  </h3>
                  <p className="mb-6 text-red-100">
                    Follow us on social media for updates, offers, and more!
                  </p>
                  <div className="flex gap-4">
                    <a
                      href="#"
                      className="w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                    >
                      <Facebook className="w-6 h-6" />
                    </a>
                    <a
                      href="#"
                      className="w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                    >
                      <Instagram className="w-6 h-6" />
                    </a>
                    <a
                      href="#"
                      className="w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                    >
                      <Twitter className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="bg-white dark:bg-gray-900 py-16">
            <div className="container mx-auto px-4">
              <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-4 scroll-animate">
                Quick Answers
              </h2>
              <p className="text-center text-gray-600 dark:text-gray-400 mb-12 scroll-animate max-w-2xl mx-auto">
                Can't find what you're looking for? Check out our FAQ page or reach out directly!
              </p>
              <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {[
                  {
                    q: "What are your delivery hours?",
                    a: "We deliver from 6 AM to 10 PM on weekdays and 6 AM to 6 PM on Sundays.",
                  },
                  {
                    q: "Do you deliver to my area?",
                    a: "We currently deliver across Mumbai. Enter your pincode in the app to check availability.",
                  },
                  {
                    q: "How do I track my order?",
                    a: "You can track your order in real-time through our mobile app after placing an order.",
                  },
                  {
                    q: "What's your return policy?",
                    a: "We offer 100% money-back guarantee if you're not satisfied with the quality. Contact us immediately.",
                  },
                ].map((faq, index) => (
                  <div
                    key={index}
                    className="scroll-animate bg-gray-50 dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-red-600 transition-colors duration-200"
                  >
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {faq.q}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
              <div className="text-center mt-8 scroll-animate">
                <a
                  href="/faq"
                  className="inline-block text-red-600 hover:text-red-700 font-semibold transition-colors duration-200"
                >
                  View All FAQs →
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="w-full bg-gray-900 dark:bg-black text-gray-300 p-8 md:p-16 relative z-10">
          <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-1">
              <a href="/" className="flex items-center space-x-2 mb-4">
                <Drumstick className="h-7 w-7 text-red-500" />
                <span className="text-3xl font-bold text-white tracking-tight">
                  Taaza
                </span>
              </a>
              <p className="text-gray-400 mb-6">
                The freshest meat, delivered to you.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook className="h-6 w-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram className="h-6 w-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter className="h-6 w-6" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="/" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
                <li><a href="/shop" className="text-gray-400 hover:text-white transition-colors">Shop</a></li>
                <li><a href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-3">
                <li><a href="/faq" className="text-gray-400 hover:text-white transition-colors">FAQ</a></li>
                <li><a href="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Contact Info</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-gray-400">
                  <Phone className="w-5 h-5 mt-0.5" />
                  <span>+91 98765 43210</span>
                </li>
                <li className="flex items-start gap-2 text-gray-400">
                  <Mail className="w-5 h-5 mt-0.5" />
                  <span>hello@taaza.com</span>
                </li>
                <li className="flex items-start gap-2 text-gray-400">
                  <MapPin className="w-5 h-5 mt-0.5" />
                  <span>Mumbai, Maharashtra, India</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-12 pt-8 text-center">
            <p className="text-gray-500">
              &copy; {new Date().getFullYear()} Taaza. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
