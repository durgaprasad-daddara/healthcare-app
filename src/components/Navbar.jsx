"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAccessibility } from "@/components/AccessibilityProvider";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isLargeText, toggleTextSize } = useAccessibility();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#features", label: "Features" },
    { href: "#how-it-works", label: "How It Works" },
    { href: "#providers", label: "Providers" },
    { href: "#about", label: "About" },
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-10 py-4 max-w-[1280px] mx-auto transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-md"
          : "bg-surface shadow-sm"
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center">
          <span className="material-symbols-outlined text-white text-2xl">
            home_health
          </span>
        </div>
        <span className="text-headline-md font-bold text-primary">
          ElderCare Connect
        </span>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            className={`text-body-md transition-colors duration-200 ${
              i === 0
                ? "text-primary font-bold border-b-2 border-primary pb-1"
                : "text-on-surface-variant hover:text-primary-container"
            }`}
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <Link href="/login">
          <button
            id="nav-login-btn"
            className="px-6 py-2 rounded-lg text-primary font-bold hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            Login
          </button>
        </Link>
        <Link href="/register">
          <button
            id="nav-register-btn"
            className="px-6 py-3 bg-primary text-on-primary rounded-xl font-bold active:scale-95 transition-transform hover:bg-primary-container cursor-pointer"
          >
            Register
          </button>
        </Link>

        {/* Accessibility Text Size Toggle */}
        <button
          id="text-size-toggle"
          title="Toggle Text Size"
          onClick={toggleTextSize}
          className={`p-2 rounded-full border-2 transition-colors flex items-center justify-center ${
            isLargeText
              ? "bg-primary border-primary"
              : "border-outline-variant hover:border-primary"
          }`}
        >
          <span
            className={`material-symbols-outlined ${
              isLargeText ? "text-white" : "text-primary"
            }`}
          >
            format_size
          </span>
        </button>
      </div>
    </nav>
  );
}
