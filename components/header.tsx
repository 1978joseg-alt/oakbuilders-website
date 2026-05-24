"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--background)]/80 backdrop-blur-md border-b border-[var(--border)]">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Oak Builders
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors text-sm uppercase tracking-wide"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:8157620709"
            className="flex items-center gap-2 bg-[var(--accent)] text-[var(--accent-foreground)] px-5 py-2.5 rounded-full font-medium hover:opacity-90 transition-opacity text-sm"
          >
            <Phone className="w-4 h-4" />
            815-762-0709
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[var(--background)] border-t border-[var(--border)] px-6 py-6">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg py-2 border-b border-[var(--border)]"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:8157620709"
              className="flex items-center justify-center gap-2 bg-[var(--accent)] text-[var(--accent-foreground)] px-5 py-3 rounded-full font-medium mt-4"
            >
              <Phone className="w-4 h-4" />
              815-762-0709
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
