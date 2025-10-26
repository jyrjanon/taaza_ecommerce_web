"use client"; // This is necessary for the interactive mobile menu

// 1. Import useTheme, useEffect, useRef
import React, { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";

// Add Facebook, Instagram, Twitter, Sun, and Moon icons
import {
  Drumstick,
  Menu,
  X,
  Star,
  Smartphone,
  Facebook,
  Instagram,
  Twitter,
  Sun,
  Moon,
  ShoppingCart,
  Heart,
  Zap,
  Clock,
  Weight,
  Flame,
  Sparkles,
  TrendingUp,
} from "lucide-react";

/**
 * Header Component
 * Now accepts theme state and a toggle function as props.
 * ADD: 'mounted' prop to prevent hydration errors.
 */
function Header({
  theme,
  toggleTheme,
  mounted, // 2. Accept mounted prop
}: {
  theme: string | undefined; // Theme can be undefined on first render
  toggleTheme: () => void;
  mounted: boolean;
}) {
  // Navigation links for the header
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg shadow-md border-b border-white/20 dark:border-gray-700/50 font-sans">
      <nav className="container mx-auto flex items-center justify-between p-4">
        {/* Logo and Brand Name - Always visible */}
        <a href="/" className="flex items-center space-x-2">
          {/* Meat-related icon as requested */}
          <Drumstick className="h-7 w-7 text-red-600" />
          {/* Brand Name with custom typography */}
          <span className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
            Taaza
          </span>
        </a>

        {/* Desktop Navigation */}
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
          
          {/* 3. Only render the button when mounted */}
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

          {/* Call-to-action button */}
          <a
            href="/order"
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

/**
 * ProductCard Component - Enhanced with all features
 */
function ProductCard({ product }: { product: any }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const scrollToAppDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const appSection = document.getElementById('app-download-section');
    if (appSection) {
      appSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  // Calculate discount percentage and savings
  const getDiscountInfo = () => {
    if (!product.originalPrice || !product.discount) return null;
    
    const savings = parseFloat(product.originalPrice) - parseFloat(product.price);
    const percentageMatch = product.discount.match(/(\d+)/);
    const percentage = percentageMatch ? parseInt(percentageMatch[1]) : 0;
    
    return { savings, percentage };
  };

  const discountInfo = getDiscountInfo();
  
  // Determine badge style based on discount percentage
  const getDiscountBadgeStyle = () => {
    if (!discountInfo) return { bg: 'bg-red-600', text: 'text-white', glow: '' };
    
    if (discountInfo.percentage >= 20) {
      return {
        bg: 'bg-gradient-to-r from-red-600 via-orange-600 to-red-600',
        text: 'text-white',
        glow: 'shadow-lg shadow-red-500/50',
        icon: <Flame className="w-3 h-3" />,
      };
    } else if (discountInfo.percentage >= 10) {
      return {
        bg: 'bg-gradient-to-r from-orange-500 to-orange-600',
        text: 'text-white',
        glow: 'shadow-md shadow-orange-500/40',
        icon: <Sparkles className="w-3 h-3" />,
      };
    } else {
      return {
        bg: 'bg-gradient-to-r from-yellow-500 to-yellow-600',
        text: 'text-white',
        glow: 'shadow-sm shadow-yellow-500/30',
        icon: <TrendingUp className="w-3 h-3" />,
      };
    }
  };

  const badgeStyle = getDiscountBadgeStyle();

  return (
    <div
      className="flex-none w-72 bg-white dark:bg-gray-800 rounded-xl shadow-lg dark:shadow-xl dark:shadow-black/20 overflow-hidden transition-all duration-300 hover:shadow-2xl dark:hover:shadow-2xl dark:hover:shadow-black/30 hover:-translate-y-2 group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden">
        {/* Product Image with zoom effect */}
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://placehold.co/300x200/ef4444/white?text=Image+Error";
          }}
        />
        
        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Discount Badge - Only badge shown */}
        {product.discount && discountInfo && (
          <div className="absolute top-2 right-2">
            <div className="bg-red-600 text-white px-3 py-1.5 rounded-lg font-bold text-sm shadow-lg">
              {product.discount}
            </div>
          </div>
        )}
      </div>

      <div className="p-4">
        {/* Product Title */}
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 truncate mb-1">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center mb-2">
          <div className="flex text-yellow-400">
            {[...Array(Math.floor(product.rating))].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
            {product.rating % 1 !== 0 && (
              <Star className="w-4 h-4" style={{ clipPath: "inset(0 50% 0 0)" }} />
            )}
            {[...Array(5 - Math.ceil(product.rating))].map((_, i) => (
              <Star
                key={i}
                className="w-4 h-4 text-gray-300 dark:text-gray-600 fill-current"
              />
            ))}
          </div>
          <span className="text-gray-500 dark:text-gray-400 text-xs ml-2">
            ({product.reviews})
          </span>
        </div>

        {/* Price with original price strikethrough */}
        <div className="mb-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              ₹{product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                ₹{product.originalPrice}
              </span>
            )}
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400">per kg</span>
        </div>

        {/* Delivery Time */}
        {product.deliveryTime && (
          <div className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400 mb-3">
            <Clock className="w-3 h-3" />
            <span>Delivery in {product.deliveryTime}</span>
          </div>
        )}

        {/* Buy Now Button - Appears on hover */}
        <button
          onClick={scrollToAppDownload}
          className={`w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg ${
            isHovered
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-2 pointer-events-none"
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          Buy Now
        </button>
      </div>
    </div>
  );
}

/**
 * Main Page Component
 * This is the default export for your page.tsx.
 * It now renders the Header and some placeholder page content.
 */
export default function Home() {
  // Mock data for the top products with enhanced fields
  const topProducts = [
    {
      id: 1,
      name: "Fresh Chicken Curry Cut",
      price: "280",
      originalPrice: "330",
      rating: 4.5,
      reviews: 120,
      tag: "Best Seller",
      discount: "15% OFF",
      imageUrl: "https://placehold.co/300x200/f87171/white?text=Chicken+Curry+Cut",
      weights: ["500g", "1kg"],
      deliveryTime: "30 mins",
      freshToday: true,
      stock: 15,
    },
    {
      id: 2,
      name: "Premium Mutton Chops",
      price: "720",
      originalPrice: "800",
      rating: 4.8,
      reviews: 95,
      tag: "Premium",
      discount: "10% OFF",
      imageUrl: "https://placehold.co/300x200/ef4444/white?text=Mutton+Chops",
      weights: ["500g", "1kg", "2kg"],
      deliveryTime: "45 mins",
      freshToday: true,
      stock: 8,
    },
    {
      id: 3,
      name: "Lean Goat Mince (Keema)",
      price: "650",
      originalPrice: "685",
      rating: 4.6,
      reviews: 88,
      tag: null,
      discount: "5% OFF",
      imageUrl: "https://placehold.co/300x200/dc2626/white?text=Goat+Keema",
      weights: ["500g", "1kg"],
      deliveryTime: "40 mins",
      freshToday: false,
      stock: 20,
    },
    {
      id: 4,
      name: "Boneless Chicken Breast",
      price: "340",
      originalPrice: "425",
      rating: 4.7,
      reviews: 150,
      tag: "High Protein",
      discount: "20% OFF",
      imageUrl: "https://placehold.co/300x200/b91c1c/white?text=Chicken+Breast",
      weights: ["250g", "500g", "1kg"],
      deliveryTime: "25 mins",
      freshToday: true,
      stock: 25,
    },
    {
      id: 5,
      name: "Fresh Fish - Rohu",
      price: "310",
      originalPrice: null,
      rating: 4.4,
      reviews: 75,
      tag: "Fresh Catch",
      discount: null,
      imageUrl: "https://placehold.co/300x200/991b1b/white?text=Rohu+Fish",
      weights: ["500g", "1kg"],
      deliveryTime: "35 mins",
      freshToday: true,
      stock: 5,
    },
  ];

  // 5. Use the 'useTheme' hook instead of 'useState'
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const pathname = usePathname();

  // 6. Set mounted to true after the component mounts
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

    // Observe all elements with scroll-animate class
    const elements = document.querySelectorAll(".scroll-animate");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [mounted]);

  // 7. Update toggleTheme to use setTheme from the hook
  const toggleTheme = () => {
    const currentTheme = resolvedTheme || theme;
    const newTheme = currentTheme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  return (
    <>
      {/* This style block contains the animations for:
        1. @keyframes scroll: The infinite auto-scroll carousel.
        2. @keyframes float: The gentle bobbing animation for icons.
      */}
      <style jsx global>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-288px * 5 - 1.5rem * 5)); /* (card width * 5 cards) - (gap * 5 gaps) */
          }
        }
        @keyframes float {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
          100% {
            transform: translateY(0px);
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
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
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
        @keyframes pulse {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.6;
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        /* This helper class pauses the animation on hover. Applied to the parent. */
        .animation-pause-on-hover:hover > * {
          animation-play-state: paused;
        }
        /* Scroll animation styles */
        .scroll-animate {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .scroll-animate.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
        /* Stagger animations for children */
        .scroll-animate:nth-child(1) { transition-delay: 0s; }
        .scroll-animate:nth-child(2) { transition-delay: 0.1s; }
        .scroll-animate:nth-child(3) { transition-delay: 0.2s; }
        .scroll-animate:nth-child(4) { transition-delay: 0.3s; }
        .scroll-animate:nth-child(5) { transition-delay: 0.4s; }
      `}</style>

      {/* 8. REMOVE the conditional 'dark' class from here.
        The ThemeProvider now adds 'dark' to the <html> tag,
        which is what Tailwind is listening for.
      */}
      <div className="flex flex-col min-h-screen transition-colors duration-300 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="fixed inset-0 pointer-events-none z-0">
          {/* Gradient Orbs */}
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
          
          {/* Floating Particles */}
          {[...Array(12)].map((_, i) => {
            // Use stable values based on index to prevent hydration errors
            const positions = [12, 28, 45, 63, 18, 72, 38, 85, 22, 55, 68, 90];
            const durations = [18, 22, 19, 24, 16, 21, 23, 20, 17, 25, 19, 22];
            const delays = [0, 1.2, 2.5, 0.8, 3.1, 1.8, 4.2, 2.1, 1.5, 3.5, 0.5, 2.8];
            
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
          
          {/* Mesh Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-red-50/5 dark:via-red-900/5 to-transparent" />
        </div>

        {/* Content wrapper with relative positioning */}
        <div className="relative z-10">
          {/* 9. Pass the 'mounted' prop to the Header */}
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
                  {link.name === 'Home' && <Drumstick className="h-5 w-5 mb-1" />}
                  {link.name === 'Shop' && <ShoppingCart className="h-5 w-5 mb-1" />}
                  {link.name === 'About Us' && <Heart className="h-5 w-5 mb-1" />}
                  {link.name === 'Contact' && <Smartphone className="h-5 w-5 mb-1" />}
                  <span className="text-xs font-medium">{link.name}</span>
                </a>
              );
            })}
          </div>
        </nav>

        {/* Main content area */}
        <main className="flex-grow container mx-auto p-8 pb-24 md:pb-8 relative z-10">
          {/* --- Top Products Carousel Section --- */}
          <div className="mt-8 scroll-animate">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center md:text-left">
              Our Top Products
            </h2>

            {/* This container enables the infinite scroll.
              - `overflow-hidden`: Hides the parts of the list that are off-screen.
              - `animation-pause-on-hover`: Custom class to pause child animation.
            */}
            <div className="w-full overflow-hidden animation-pause-on-hover">
              <div
                className="flex gap-6"
                style={{
                  animation: "scroll 20s linear infinite",
                }}
              >
                {/* List 1: The original products */}
                {topProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}

                {/* List 2: A copy for the seamless loop */}
                {topProducts.map((product) => (
                  <ProductCard key={`copy-${product.id}`} product={product} />
                ))}
              </div>
            </div>

            {/* Browse All Products Button */}
            <div className="text-center mt-10">
              <a
                href="/shop"
                className="bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-900 px-8 py-3 rounded-lg font-medium text-lg hover:bg-gray-900 dark:hover:bg-white transition-all duration-200 shadow-md"
              >
                Browse All Products
              </a>
            </div>
          </div>
          {/* --- End of Top Products Section --- */}

          {/* --- Download App Section --- */}
          <div id="app-download-section" className="mt-24 bg-red-50 dark:bg-red-950/50 rounded-2xl p-8 md:p-12 border border-red-100 dark:border-red-900/30 scroll-animate">
            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
              {/* Column 1: Illustration */}
              <div className="flex justify-center">
                <img
                  src="/undraw_shopping_app.svg" // <-- PUT YOUR UNDRAW SVG FILENAME HERE
                  alt="Download the Taaza App"
                  className="w-full max-w-sm"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>

              {/* Column 2: Text & Buttons */}
              <div className="text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                  Order on the Go!
                </h2>
                <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
                  Get the freshest cuts delivered to your doorstep. Download the
                  Taaza app for exclusive deals, faster checkout, and order
                  tracking.
                </p>

                <div className="flex flex-col sm:flex-row justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                  <a
                    href="#"
                    className="flex items-center justify-center rounded-lg shadow-md transition-transform hover:scale-105 min-w-[180px] h-[60px] overflow-hidden"
                  >
                    <img
                      src="/google-play.svg" // <-- SET YOUR GOOGLE PLAY SVG FILENAME HERE
                      alt="Get on Google Play"
                      className="w-full h-full object-cover"
                    />
                  </a>

                  <a
                    href="#"
                    className="flex items-center justify-center rounded-lg shadow-md transition-transform hover:scale-105 min-w-[180px] h-[60px] overflow-hidden"
                  >
                    <img
                      src="/app-store.svg" // <-- SET YOUR APP STORE SVG FILENAME HERE
                      alt="Download on the App Store"
                      className="w-full h-full object-cover"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
          {/* --- End Download App Section --- */}

          {/* --- How It Works Section --- */}
          <div className="mt-24 text-center">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-16 scroll-animate">
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {/* Step 1 */}
              <div className="flex flex-col items-center scroll-animate">
                <img
                  src="/step-1-browse.svg" // <-- YOUR SVG HERE
                  alt="Browse & Order"
                  className="h-32 w-32 mb-6 animate-float"
                  style={{ animationDelay: "0s" }}
                />
                <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-3 tracking-wide">
                  1. Browse & Order
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-400 max-w-xs">
                  Download the Taaza app and browse our wide selection of fresh
                  cuts.
                </p>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center scroll-animate">
                <img
                  src="/step-2-pack.svg" // <-- YOUR SVG HERE
                  alt="We Pack It Fresh"
                  className="h-32 w-32 mb-6 animate-float"
                  style={{ animationDelay: "0.5s" }}
                />
                <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-3 tracking-wide">
                  2. We Pack It Fresh
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-400 max-w-xs">
                  Our team expertly prepares and packs your order with hygiene as
                  top priority.
                </p>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center scroll-animate">
                <img
                  src="/step-3-delivery.svg" // <-- YOUR SVG HERE
                  alt="Fast Delivery"
                  className="h-32 w-32 mb-6 animate-float"
                  style={{ animationDelay: "1s" }}
                />
                <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-3 tracking-wide">
                  3. Fast Delivery
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-400 max-w-xs">
                  Get your fresh, raw meat delivered straight to your doorstep
                  in minutes.
                </p>
              </div>
            </div>
          </div>
          {/* --- End How It Works Section --- */}

          {/* Placeholder content cards */}
          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 scroll-animate">
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-3">
                Prime Cuts
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Hand-selected, premium quality meat, prepared by our expert
                butchers.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 scroll-animate">
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-3">
                Fresh Daily
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                We source our products daily to ensure you get the freshest meat
                possible.
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 scroll-animate">
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-3">
                Local & Sustainable
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Committed to supporting local farms and sustainable practices.
              </p>
            </div>
          </div>
        </main>

        {/* --- Comprehensive Footer --- */}
        <footer className="w-full bg-gray-900 dark:bg-black text-gray-300 dark:text-gray-400 p-8 md:p-16 mt-24 relative z-10">
          <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            {/* Column 1: Brand and Socials */}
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
                  className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors"
                >
                  <Facebook className="h-6 w-6" />
                </a>
                <a
                  href="#"
                  aria-label="Instagram"
                  className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors"
                >
                  <Instagram className="h-6 w-6" />
                </a>
                <a
                  href="#"
                  aria-label="Twitter"
                  className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors"
                >
                  <Twitter className="h-6 w-6" />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-white dark:text-gray-200 mb-4">
                Quick Links
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="/shop"
                    className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors"
                  >
                    Shop All
                  </a>
                </li>
                <li>
                  <a
                    href="/about"
                    className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/deals"
                    className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors"
                  >
                    Deals
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Support */}
            <div>
              <h4 className="text-lg font-semibold text-white dark:text-gray-200 mb-4">
                Support
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="/faq"
                    className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors"
                  >
                    FAQ
                  </a>
                </li>
                <li>
                  <a
                    href="/delivery"
                    className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors"
                  >
                    Delivery Info
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy"
                    className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div>
              <h4 className="text-lg font-semibold text-white dark:text-gray-200 mb-4">
                Stay Updated
              </h4>
              <p className="text-gray-400 dark:text-gray-500 mb-4">
                Get exclusive deals and updates straight to your inbox.
              </p>
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  <button
                    type="submit"
                    className="bg-red-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-red-700 transition-all duration-200 shadow-sm"
                  >
                    Subscribe
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="border-t border-gray-700 dark:border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-500 dark:text-gray-600">
              &copy; {new Date().getFullYear()} Taaza. All rights reserved.
            </p>
          </div>
        </footer>
        {/* --- End of Footer --- */}
      </div>
    </>
  );
}