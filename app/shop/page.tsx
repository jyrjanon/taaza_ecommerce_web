"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import {
  Drumstick,
  Sun,
  Moon,
  Search,
  SlidersHorizontal,
  ShoppingCart,
  Heart,
  Zap,
  Clock,
  Weight,
  Flame,
  Sparkles,
  TrendingUp,
  ChevronDown,
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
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

// Enhanced ProductCard Component
function ProductCard({ product }: { product: any }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const scrollToAppDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    window.location.href = "/#app-download-section";
  };

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const getDiscountInfo = () => {
    if (!product.originalPrice || !product.discount) return null;
    
    const savings = parseFloat(product.originalPrice) - parseFloat(product.price);
    const percentageMatch = product.discount.match(/(\d+)/);
    const percentage = percentageMatch ? parseInt(percentageMatch[1]) : 0;
    
    return { savings, percentage };
  };

  const discountInfo = getDiscountInfo();
  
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
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg dark:shadow-xl dark:shadow-black/20 overflow-hidden transition-all duration-300 hover:shadow-2xl dark:hover:shadow-2xl dark:hover:shadow-black/30 hover:-translate-y-2 group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://placehold.co/300x200/ef4444/white?text=Image+Error";
          }}
        />
        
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
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 truncate mb-1">
          {product.name}
        </h3>

        <div className="flex items-center mb-2">
          <div className="flex text-yellow-400">
            {[...Array(Math.floor(product.rating))].map((_, i) => (
              <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
            ))}
          </div>
          <span className="text-gray-500 dark:text-gray-400 text-xs ml-2">
            ({product.reviews})
          </span>
        </div>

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

export default function ShopPage() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const pathname = usePathname();
  const [showFilters, setShowFilters] = useState(false);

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

  const categories = [
    { name: "All", count: 24, icon: "🍖" },
    { name: "Chicken", count: 8, icon: "🐔" },
    { name: "Mutton", count: 6, icon: "🐑" },
    { name: "Fish", count: 5, icon: "🐟" },
    { name: "Seafood", count: 3, icon: "🦐" },
    { name: "Ready to Cook", count: 2, icon: "🍲" },
  ];

  const allProducts = [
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
      category: "Chicken",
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
      category: "Mutton",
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
      category: "Mutton",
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
      category: "Chicken",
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
      category: "Fish",
    },
    {
      id: 6,
      name: "Chicken Wings",
      price: "260",
      originalPrice: "300",
      rating: 4.3,
      reviews: 65,
      tag: null,
      discount: "13% OFF",
      imageUrl: "https://placehold.co/300x200/f87171/white?text=Chicken+Wings",
      weights: ["500g", "1kg"],
      deliveryTime: "30 mins",
      freshToday: true,
      stock: 18,
      category: "Chicken",
    },
    {
      id: 7,
      name: "Prawns Large",
      price: "550",
      originalPrice: "650",
      rating: 4.9,
      reviews: 110,
      tag: "Premium",
      discount: "15% OFF",
      imageUrl: "https://placehold.co/300x200/f97316/white?text=Prawns",
      weights: ["250g", "500g"],
      deliveryTime: "40 mins",
      freshToday: true,
      stock: 12,
      category: "Seafood",
    },
    {
      id: 8,
      name: "Mutton Leg Boneless",
      price: "780",
      originalPrice: "850",
      rating: 4.7,
      reviews: 82,
      tag: "Best Seller",
      discount: "8% OFF",
      imageUrl: "https://placehold.co/300x200/dc2626/white?text=Mutton+Leg",
      weights: ["500g", "1kg"],
      deliveryTime: "50 mins",
      freshToday: true,
      stock: 10,
      category: "Mutton",
    },
  ];

  // Get min and max prices from products
  const minPrice = Math.min(...allProducts.map(p => parseFloat(p.price)));
  const maxPrice = Math.max(...allProducts.map(p => parseFloat(p.price)));

  // Filter and sort products
  const filteredProducts = allProducts
    .filter((product) => {
      const price = parseFloat(product.price);
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = price >= priceRange[0] && price <= priceRange[1];
      return matchesCategory && matchesSearch && matchesPrice;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return parseFloat(a.price) - parseFloat(b.price);
      if (sortBy === "price-high") return parseFloat(b.price) - parseFloat(a.price);
      if (sortBy === "rating") return b.rating - a.rating;
      return 0; // featured
    });

  // Check if any filters are active
  const hasActiveFilters = selectedCategory !== "All" || searchQuery !== "" || priceRange[0] !== 0 || priceRange[1] !== 1000;

  // Clear all filters
  const clearFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setPriceRange([0, 1000]);
  };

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
      `}</style>

      <div className="flex flex-col min-h-screen transition-colors duration-300 relative overflow-hidden bg-gray-50 dark:bg-gray-950">
        {/* Animated Background */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div 
            className="absolute top-20 left-10 w-72 h-72 bg-red-400/20 dark:bg-red-600/10 rounded-full blur-3xl"
            style={{ animation: "floatOrb 20s ease-in-out infinite" }}
          />
          <div 
            className="absolute top-1/3 right-20 w-96 h-96 bg-orange-300/20 dark:bg-orange-500/10 rounded-full blur-3xl"
            style={{ animation: "floatOrb 25s ease-in-out infinite 5s" }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-red-50/5 dark:via-red-900/5 to-transparent" />
        </div>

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

        <main className="flex-grow relative z-10 pb-20 md:pb-0">
          {/* Search & Filter Bar */}
          <section className="sticky top-[72px] z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-md">
            <div className="container mx-auto px-4 py-4">
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for products..."
                    className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20 outline-none transition-all duration-200 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                </div>

                {/* Price Range Filter */}
                <div className="flex items-center gap-2 min-w-[280px]">
                  <span className="text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">Price: ₹{priceRange[0]} - ₹{priceRange[1]}</span>
                  <input
                    type="range"
                    min={minPrice}
                    max={maxPrice}
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="flex-1 accent-red-600"
                  />
                </div>

                {/* Sort */}
                <div className="relative min-w-[200px]">
                  <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full pl-11 pr-10 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20 outline-none transition-all duration-200 bg-white dark:bg-gray-800 text-gray-900 dark:text-white appearance-none cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>

                {/* Clear Filters Button */}
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="px-4 py-3 text-sm font-medium text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 whitespace-nowrap"
                  >
                    Clear All
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* Categories */}
          <section className="container mx-auto px-4 py-8">
            <div className="flex overflow-x-auto gap-3 pb-2 scrollbar-hide">
              {categories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => setSelectedCategory(category.name)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold whitespace-nowrap transition-all duration-200 ${
                    selectedCategory === category.name
                      ? "bg-red-600 text-white shadow-lg scale-105"
                      : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  <span className="text-xl">{category.icon}</span>
                  <span>{category.name}</span>
                  <span className="text-xs opacity-75">({category.count})</span>
                </button>
              ))}
            </div>
          </section>

          {/* Products Grid */}
          <section className="container mx-auto px-4 pb-16">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {selectedCategory === "All" ? "All Products" : selectedCategory}
                <span className="text-gray-500 dark:text-gray-400 ml-2 text-lg font-normal">
                  ({filteredProducts.length} items)
                </span>
              </h2>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  No products found
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Try adjusting your search or filters
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="scroll-animate">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}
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
