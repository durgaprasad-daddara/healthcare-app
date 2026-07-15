"use client";

import React from "react";
import FadeIn from "@/components/FadeIn";
import Link from "next/link";

const trustIndicators = [
  { icon: "verified_user", label: "Verified Providers" },
  { icon: "distance", label: "3km Radius Matching" },
  { icon: "monitoring", label: "Real-Time Health Reports" },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-5 md:px-10 py-16 md:py-24 max-w-[1280px] mx-auto"
    >
      <FadeIn>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="z-10">
            <h1 className="text-headline-xl-mobile md:text-headline-xl font-bold text-on-surface mb-6">
              Trusted Home Healthcare for Your Loved Ones
            </h1>
            <p className="text-body-lg text-on-surface-variant mb-10 max-w-xl">
              Compassionate professional care delivered to your doorstep. From
              medication management to post-hospital recovery, we connect you
              with verified doctors and nurses in your neighborhood.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/register">
                <button
                  id="hero-book-btn"
                  className="h-14 px-8 bg-primary text-on-primary rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary-container transition-colors soft-shadow cursor-pointer"
                >
                  <span className="material-symbols-outlined">
                    medical_services
                  </span>
                  Book a Nurse/Doctor
                </button>
              </Link>
              <Link href="/register/provider">
                <button
                  id="hero-provider-btn"
                  className="h-14 px-8 border-2 border-primary text-primary rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary/10 transition-colors cursor-pointer"
                >
                  Join as a Provider
                </button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap gap-6 border-t border-outline-variant pt-8">
              {trustIndicators.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {item.icon}
                  </span>
                  <span className="text-label-md font-semibold">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div
              className="aspect-[4/3] rounded-[2rem] overflow-hidden soft-shadow bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBoNy79rPeaTsYiGdG0AWEGG68LUkXA8eQpdHp51ydwfIIOi3wwQl0SzK8wC0bWGAUJGJBr8g9W_SLI7ZRYHIIRPuqLK_YWOg9CwMrrbB9lTLkiD6mi4kx3BUx8KYE9vN9iD8fZFw_TmMkS5asrM-u6Cy5lBlYsscSzMni1J6TJYwE5ApYj6eEROvHheVK6OhJs0OOreQPPHSxA9ftg-3TSMyN8BU8InKGdsTNRSVvhQK6DeCbNbNWAwQ')",
              }}
              aria-label="A professional nurse in teal scrubs gently holding the hand of an elderly woman in a comfortable living room"
            />

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-2xl soft-shadow border border-white/20 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-white">
                    favorite
                  </span>
                </div>
                <div>
                  <p className="font-bold text-primary">5,000+</p>
                  <p className="text-sm text-on-surface-variant">
                    Families Trusted Us
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
