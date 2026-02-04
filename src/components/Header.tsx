'use client';

import { useState } from 'react';

const navLinks = [
  { href: '#inventory', label: 'Inventory' },
  { href: '#about', label: 'About' },
  { href: '#sell', label: 'Sell Your Car' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-cream-100/95 backdrop-blur-sm border-b border-tobacco-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-tobacco-800 rounded-full flex items-center justify-center">
              <span className="text-gold-400 font-serif font-bold text-lg md:text-xl">CC</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-serif text-xl md:text-2xl font-semibold text-tobacco-900">
                Cigar City <span className="text-gold-600">Cars</span>
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-tobacco-700 hover:text-tobacco-900 font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a href="tel:+18135551234" className="btn-primary text-sm">
              (813) 555-1234
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-tobacco-800"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-tobacco-200 mt-2 pt-4">
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-tobacco-700 hover:text-tobacco-900 font-medium py-2"
                >
                  {link.label}
                </a>
              ))}
              <a href="tel:+18135551234" className="btn-primary text-center mt-2">
                (813) 555-1234
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
