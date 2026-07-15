"use client";

import React, { useState } from "react";

export default function HelpFAB() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      id="help-fab"
      aria-label="Open chat support"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="fixed bottom-8 right-8 w-16 h-16 bg-primary text-on-primary rounded-full soft-shadow flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40"
    >
      <span className="material-symbols-outlined text-3xl">chat</span>
      <span
        className={`absolute right-20 bg-primary text-on-primary px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-opacity duration-200 ${
          isHovered ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        Need help? Chat with us!
      </span>
    </button>
  );
}
