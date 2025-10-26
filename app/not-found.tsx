"use client";

import Link from "next/link";
import { Home, ArrowLeft, Search, ShoppingBag } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-red-50 dark:from-gray-950 dark:to-red-950 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        {/* 404 Illustration */}
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-red-600 dark:text-red-500 mb-4">
            404
          </h1>
          <div className="text-6xl mb-4">🍖</div>
        </div>

        {/* Error Message */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Oops! Page Not Found
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
          The page you're looking for seems to have gone missing. Let's get you back on track!
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Home className="w-5 h-5" />
            Go to Homepage
          </Link>
          
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-900 dark:hover:bg-white transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <ShoppingBag className="w-5 h-5" />
            Browse Products
          </Link>
        </div>

        {/* Helpful Links */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            You might be looking for:
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/about"
              className="text-sm text-red-600 dark:text-red-400 hover:underline"
            >
              About Us
            </Link>
            <span className="text-gray-400">•</span>
            <Link
              href="/contact"
              className="text-sm text-red-600 dark:text-red-400 hover:underline"
            >
              Contact
            </Link>
            <span className="text-gray-400">•</span>
            <Link
              href="/shop"
              className="text-sm text-red-600 dark:text-red-400 hover:underline"
            >
              Shop
            </Link>
          </div>
        </div>

        {/* Search Suggestion */}
        <div className="mt-8">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
          >
            <Search className="w-4 h-4" />
            <span className="text-sm">Try searching for products</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
