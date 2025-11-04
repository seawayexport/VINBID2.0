'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState<'current' | 'archive'>('current');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle search logic
    console.log('Searching for:', searchQuery);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      {/* Top Bar */}
      <div className="border-b border-gray-200 py-2 px-4 bg-gray-50">
        <div className="container-custom flex items-center justify-between">
          <p className="text-sm text-gray-600">
            🚗 Welcome to VINBID - Your Car Auction Platform
          </p>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/en" className="hover:text-primary">EN</Link>
            <Link href="/pl" className="hover:text-primary">PL</Link>
            <Link href="/ru" className="hover:text-primary">RU</Link>
            <Link href="/ua" className="hover:text-primary">UA</Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="py-4 px-4">
        <div className="container-custom flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="text-2xl font-bold text-primary">
              VINBID
            </div>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl">
            <form onSubmit={handleSearch} className="relative">
              <div className="flex items-center border-2 border-gray-300 rounded-lg overflow-hidden focus-within:border-primary transition-colors">
                <div className="relative px-3 py-2 border-r border-gray-300 bg-gray-50">
                  <button
                    type="button"
                    className="flex items-center gap-2 text-sm font-medium text-gray-700"
                    onClick={() => setSearchType(searchType === 'current' ? 'archive' : 'current')}
                  >
                    {searchType === 'current' ? 'Current' : 'Archived'}
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for vehicle by Make, Model, Lot or VIN..."
                  className="flex-1 px-4 py-2 outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-white hover:bg-opacity-90 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
            </form>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-primary transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
              Log In
            </Link>
            <Link
              href="/signup"
              className="btn-primary flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white p-4">
          <nav className="flex flex-col gap-2">
            <Link href="/how-it-works" className="py-2 px-4 hover:bg-gray-100 rounded">How It Works</Link>
            <Link href="/about" className="py-2 px-4 hover:bg-gray-100 rounded">About Us</Link>
            <Link href="/help" className="py-2 px-4 hover:bg-gray-100 rounded">Help</Link>
            <Link href="/contact" className="py-2 px-4 hover:bg-gray-100 rounded">Contact</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
