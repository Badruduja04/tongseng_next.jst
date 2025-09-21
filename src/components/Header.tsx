'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-white via-lilac-100 to-purple-200 shadow-lg sticky top-0 z-50 backdrop-blur-sm border-b border-purple-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-700 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className="ml-2 text-xl font-bold text-gray-800">TongsengCare</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="/" className="text-purple-600 hover:text-purple-700 px-3 py-2 text-sm font-medium transition-colors">
                Beranda
              </Link>
              <Link href="/doctors" className="text-gray-600 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors">
                Dokter
              </Link>
              <Link href="/appointment" className="text-gray-600 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors">
                Buat Janji
              </Link>
              <Link href="/pharmacy" className="text-gray-600 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors">
                Apotek
              </Link>
              <Link href="/articles" className="text-gray-600 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors">
                Artikel
              </Link>
            </div>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:block">
            <div className="ml-4 flex items-center space-x-4">
              <Link 
                href="/login" 
                className="text-gray-600 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors"
              >
                Masuk
              </Link>
              <Link 
                href="/register" 
                className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 shadow-lg"
              >
                Daftar
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-purple-600 focus:outline-none focus:text-purple-600"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gradient-to-b from-white to-lilac-50 border-t border-purple-200">
              <Link href="/" className="text-purple-600 block px-3 py-2 text-base font-medium">
                Beranda
              </Link>
              <Link href="/doctors" className="text-gray-600 hover:text-purple-600 block px-3 py-2 text-base font-medium">
                Dokter
              </Link>
              <Link href="/appointment" className="text-gray-600 hover:text-purple-600 block px-3 py-2 text-base font-medium">
                Buat Janji
              </Link>
              <Link href="/pharmacy" className="text-gray-600 hover:text-purple-600 block px-3 py-2 text-base font-medium">
                Apotek
              </Link>
              <Link href="/articles" className="text-gray-600 hover:text-purple-600 block px-3 py-2 text-base font-medium">
                Artikel
              </Link>
              <div className="pt-4 pb-3 border-t border-purple-200">
                <div className="flex items-center px-3 space-x-3">
                  <Link 
                    href="/login" 
                    className="text-gray-600 hover:text-purple-600 text-base font-medium"
                  >
                    Masuk
                  </Link>
                  <Link 
                    href="/register" 
                    className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-4 py-2 rounded-lg text-base font-medium transition-all duration-300"
                  >
                    Daftar
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
