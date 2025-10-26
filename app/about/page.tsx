"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import {
  Drumstick,
  Sun,
  Moon,
  Heart,
  Award,
  Users,
  Leaf,
  Clock,
  Shield,
  TrendingUp,
  Target,
  Eye,
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
  ShoppingCart,
} from "lucide-react";

// Import Header from home page (we'll reuse it)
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

export default function AboutPage() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const pathname = usePathname();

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

  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Quality First",
      description:
        "We never compromise on quality. Every cut is hand-selected by our expert butchers.",
      color: "bg-red-500",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "100% Safe",
      description:
        "FSSAI certified with strict hygiene protocols at every step of the process.",
      color: "bg-blue-500",
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Sustainable",
      description:
        "We partner with local farms committed to ethical and sustainable practices.",
      color: "bg-green-500",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Fresh Daily",
      description:
        "Sourced fresh every morning and delivered to your door within hours.",
      color: "bg-orange-500",
    },
  ];

  const stats = [
    { number: "10K+", label: "Happy Customers", icon: <Users className="w-6 h-6" /> },
    { number: "50K+", label: "Orders Delivered", icon: <TrendingUp className="w-6 h-6" /> },
    { number: "100%", label: "Quality Assured", icon: <Award className="w-6 h-6" /> },
    { number: "30min", label: "Avg. Delivery", icon: <Clock className="w-6 h-6" /> },
  ];

  const team = [
    {
      name: "Rajesh Kumar",
      role: "Founder & CEO",
      image: "https://ui-avatars.com/api/?name=Rajesh+Kumar&size=200&background=ef4444&color=fff",
    },
    {
      name: "Priya Sharma",
      role: "Head of Operations",
      image: "https://ui-avatars.com/api/?name=Priya+Sharma&size=200&background=f97316&color=fff",
    },
    {
      name: "Amit Patel",
      role: "Quality Manager",
      image: "https://ui-avatars.com/api/?name=Amit+Patel&size=200&background=22c55e&color=fff",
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
            <div className="text-center scroll-animate">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                About <span className="text-red-600">Taaza</span>
              </h1>
              <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto mb-8">
                Bringing freshness and quality to your table since 2020. We're revolutionizing the way India buys meat.
              </p>
              
              {/* Inline SVG Illustration */}
              <div className="max-w-md mx-auto mb-12">
                <svg viewBox="0 0 400 300" className="w-full h-auto">
                  {/* Cutting Board */}
                  <rect x="50" y="120" width="300" height="150" rx="10" fill="#8B4513" opacity="0.8"/>
                  <rect x="60" y="130" width="280" height="130" rx="8" fill="#A0522D" opacity="0.6"/>
                  
                  {/* Meat Pieces */}
                  <ellipse cx="150" cy="180" rx="50" ry="35" fill="#DC2626" opacity="0.9"/>
                  <ellipse cx="150" cy="180" rx="45" ry="30" fill="#EF4444" opacity="0.8"/>
                  
                  <ellipse cx="250" cy="200" rx="45" ry="30" fill="#DC2626" opacity="0.9"/>
                  <ellipse cx="250" cy="200" rx="40" ry="25" fill="#EF4444" opacity="0.8"/>
                  
                  {/* Knife */}
                  <rect x="180" y="80" width="8" height="60" rx="2" fill="#4B5563"/>
                  <polygon points="184,75 184,55 195,65" fill="#9CA3AF"/>
                  <rect x="175" y="138" width="18" height="8" rx="2" fill="#6B7280"/>
                  
                  {/* Sparkles */}
                  <circle cx="120" cy="150" r="3" fill="#FCD34D" opacity="0.8">
                    <animate attributeName="opacity" values="0.8;0.3;0.8" dur="2s" repeatCount="indefinite"/>
                  </circle>
                  <circle cx="280" cy="170" r="3" fill="#FCD34D" opacity="0.8">
                    <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2s" repeatCount="indefinite"/>
                  </circle>
                  <circle cx="200" cy="250" r="3" fill="#FCD34D" opacity="0.8">
                    <animate attributeName="opacity" values="0.8;0.3;0.8" dur="2s" repeatCount="indefinite"/>
                  </circle>
                </svg>
              </div>
            </div>
          </section>

          {/* Mission & Vision */}
          <section className="bg-white dark:bg-gray-900 py-16">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="scroll-animate">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                      <Target className="w-6 h-6 text-red-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Our Mission</h2>
                  </div>
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    To make premium quality, fresh meat accessible to every household in India. We believe everyone deserves clean, hygienic, and ethically sourced meat at fair prices.
                  </p>
                </div>

                <div className="scroll-animate">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                      <Eye className="w-6 h-6 text-blue-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Our Vision</h2>
                  </div>
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    To become India's most trusted meat delivery platform, setting new standards for quality, hygiene, and customer service while supporting sustainable farming practices.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Core Values */}
          <section className="container mx-auto px-4 py-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12 scroll-animate">
              What We Stand For
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="scroll-animate bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className={`${value.color} w-16 h-16 rounded-full flex items-center justify-center text-white mb-4`}>
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Stats Section */}
          <section className="bg-red-600 dark:bg-red-900 py-16">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center scroll-animate">
                    <div className="flex justify-center mb-3 text-white opacity-80">
                      {stat.icon}
                    </div>
                    <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                      {stat.number}
                    </div>
                    <div className="text-red-100 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Team Section */}
          <section className="container mx-auto px-4 py-16">
            <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-4 scroll-animate">
              Meet Our Team
            </h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-12 scroll-animate max-w-2xl mx-auto">
              Passionate individuals dedicated to bringing quality and freshness to your table
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <div
                  key={index}
                  className="scroll-animate bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {member.name}
                    </h3>
                    <p className="text-red-600 dark:text-red-400 font-medium">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-gradient-to-r from-red-600 to-orange-600 py-16">
            <div className="container mx-auto px-4 text-center scroll-animate">
              <h2 className="text-4xl font-bold text-white mb-6">
                Ready to Experience Freshness?
              </h2>
              <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
                Join thousands of happy customers who trust Taaza for their daily meat needs
              </p>
              <a
                href="/#app-download-section"
                className="inline-block bg-white text-red-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Download App Now
              </a>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="w-full bg-gray-900 dark:bg-black text-gray-300 dark:text-gray-400 p-8 md:p-16 relative z-10">
          <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-1">
              <a href="/" className="flex items-center space-x-2 mb-4">
                <Drumstick className="h-7 w-7 text-red-500" />
                <span className="text-3xl font-bold text-white tracking-tight">
                  Taaza
                </span>
              </a>
              <p className="text-gray-400 dark:text-gray-500 mb-6">
                The freshest meat, delivered to you.
              </p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  aria-label="Facebook"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Facebook className="h-6 w-6" />
                </a>
                <a
                  href="#"
                  aria-label="Instagram"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Instagram className="h-6 w-6" />
                </a>
                <a
                  href="#"
                  aria-label="Twitter"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Twitter className="h-6 w-6" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-4">
                Quick Links
              </h4>
              <ul className="space-y-3">
                <li><a href="/" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
                <li><a href="/shop" className="text-gray-400 hover:text-white transition-colors">Shop</a></li>
                <li><a href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-4">
                Support
              </h4>
              <ul className="space-y-3">
                <li><a href="/faq" className="text-gray-400 hover:text-white transition-colors">FAQ</a></li>
                <li><a href="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-4">
                Contact Info
              </h4>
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

          <div className="border-t border-gray-700 dark:border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-500 dark:text-gray-600">
              &copy; {new Date().getFullYear()} Taaza. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
