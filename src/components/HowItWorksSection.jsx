import React from "react";
import FadeIn from "@/components/FadeIn";

const steps = [
  {
    icon: "how_to_reg",
    title: "Register",
    desc: "Quick setup for your family profile.",
  },
  {
    icon: "search",
    title: "Search",
    desc: "Find local verified caregivers.",
  },
  {
    icon: "event_available",
    title: "Book",
    desc: "Select your preferred slot & plan.",
  },
  {
    icon: "home_health",
    title: "Receive Care",
    desc: "Professional care arrives at home.",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-surface py-24 px-5 md:px-10 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto text-center">
        <FadeIn>
          <h2 className="text-headline-lg font-semibold mb-16">
            Simple 4-Step Care
          </h2>
        </FadeIn>

        <FadeIn>
          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Connector line */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-primary/10 -z-10" />

            {steps.map((step) => (
              <div key={step.title} className="flex flex-col items-center">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center border-4 border-primary/20 mb-6 soft-shadow">
                  <span className="material-symbols-outlined text-primary text-4xl">
                    {step.icon}
                  </span>
                </div>
                <h4 className="font-bold text-xl mb-2">{step.title}</h4>
                <p className="text-on-surface-variant">{step.desc}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
