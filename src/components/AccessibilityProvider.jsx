"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const AccessibilityContext = createContext({
  isLargeText: false,
  toggleTextSize: () => {},
});

export function AccessibilityProvider({ children }) {
  const [isLargeText, setIsLargeText] = useState(false);

  useEffect(() => {
    if (isLargeText) {
      document.documentElement.style.fontSize = "120%";
    } else {
      document.documentElement.style.fontSize = "100%";
    }
  }, [isLargeText]);

  const toggleTextSize = () => {
    setIsLargeText((prev) => !prev);
  };

  return (
    <AccessibilityContext.Provider value={{ isLargeText, toggleTextSize }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  return useContext(AccessibilityContext);
}
