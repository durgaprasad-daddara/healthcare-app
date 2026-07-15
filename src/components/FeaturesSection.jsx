import React from "react";
import FadeIn from "@/components/FadeIn";

const familyFeatures = [
  {
    icon: "person_search",
    title: "Search & Profile Viewing",
    desc: "Find the perfect match by filtering experience, ratings, and specialties.",
  },
  {
    icon: "calendar_month",
    title: "Simplified Booking",
    desc: "Schedule recurring visits or emergency care with a few taps.",
  },
  {
    icon: "dashboard_customize",
    title: "Monitoring Dashboard",
    desc: "Real-time updates on care status and health logs for your loved ones.",
  },
  {
    icon: "favorite_border",
    title: "Favorites & History",
    desc: "Save preferred caregivers for quick re-booking in the future.",
  },
];

const vitals = [
  { label: "Blood Pressure", value: "120/80" },
  { label: "Blood Sugar", value: "95 mg/dL" },
  { label: "Pulse Rate", value: "72 bpm" },
  { label: "Oxygen Level", value: "98%" },
  { label: "Body Temp", value: "98.6°F" },
];

const marketplaceSteps = [
  {
    num: 1,
    title: "Post Requirements",
    desc: "Describe specific needs like 24/7 care or specialized physical therapy.",
  },
  {
    num: 2,
    title: "Provider Bidding",
    desc: "Multiple verified providers offer their services and custom rates.",
  },
  {
    num: 3,
    title: "Best Match Selection",
    desc: "Choose the best fit based on price, rating, and proximity.",
  },
];

const providerFeatures = [
  {
    icon: "payments",
    title: "Earnings Dashboard",
    desc: "Transparent tracking of daily and weekly payouts.",
  },
  {
    icon: "edit_calendar",
    title: "Schedule Management",
    desc: "Set your own availability and manage appointments.",
  },
  {
    icon: "assignment_ind",
    title: "Professional Registration",
    desc: "Easy upload of credentials for 24-hour verification.",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="py-24 px-5 md:px-10 max-w-[1280px] mx-auto"
    >
      <FadeIn>
        <h2 className="text-headline-lg font-semibold text-center mb-16">
          Comprehensive Care Ecosystem
        </h2>
      </FadeIn>

      {/* For Patients & Families */}
      <FadeIn>
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-10">
            <span className="h-1 w-12 bg-primary rounded-full" />
            <h3 className="text-headline-md font-semibold text-primary">
              For Patients &amp; Families
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {familyFeatures.map((f) => (
              <div
                key={f.title}
                className="p-6 bg-white rounded-xl border border-outline-variant hover:border-primary transition-colors"
              >
                <span className="material-symbols-outlined text-primary mb-3 block">
                  {f.icon}
                </span>
                <h4 className="font-bold mb-2">{f.title}</h4>
                <p className="text-sm text-on-surface-variant">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>

      {/* Standard Home Care Services */}
      <FadeIn>
        <div className="mb-20 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <h3 className="text-headline-md font-semibold text-primary mb-6">
              Standard Home Care Services
            </h3>
            <p className="text-on-surface-variant mb-8">
              Our providers are equipped to handle essential daily health tasks
              with clinical precision.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-surface-container rounded-lg">
                <span className="material-symbols-outlined text-primary">
                  medication
                </span>
                <span className="font-bold">Medication Reminders</span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-surface-container rounded-lg">
                <span className="material-symbols-outlined text-primary">
                  healing
                </span>
                <span className="font-bold">Post-Hospital Care</span>
              </div>
            </div>
          </div>

          {/* Vitals Panel */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 soft-shadow border border-outline-variant">
            <h4 className="font-bold text-lg mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">
                vital_signs
              </span>
              Vitals Monitoring
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {vitals.map((v) => (
                <div
                  key={v.label}
                  className="text-center p-4 rounded-xl bg-background border border-outline-variant"
                >
                  <p className="text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                    {v.label}
                  </p>
                  <span className="text-2xl font-bold text-primary">
                    {v.value}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-center p-4 rounded-xl bg-primary/10 border border-primary/20">
                <span className="text-sm font-bold text-primary">
                  Recorded Hourly
                </span>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Marketplace & Provider Features */}
      <FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Marketplace */}
          <div className="bg-surface-container-high p-8 rounded-3xl">
            <h3 className="text-headline-md font-semibold text-tertiary mb-6">
              Custom Requirement Marketplace
            </h3>
            <ul className="space-y-6">
              {marketplaceSteps.map((step) => (
                <li key={step.num} className="flex gap-4">
                  <span className="w-8 h-8 rounded-full bg-tertiary text-on-tertiary flex items-center justify-center shrink-0 font-bold">
                    {step.num}
                  </span>
                  <div>
                    <h4 className="font-bold">{step.title}</h4>
                    <p className="text-sm text-on-surface-variant">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Provider Tools */}
          <div className="bg-primary/5 p-8 rounded-3xl border border-primary/10">
            <h3 className="text-headline-md font-semibold text-primary mb-6">
              For Nurses &amp; Doctors
            </h3>
            <div className="space-y-4">
              {providerFeatures.map((f) => (
                <div
                  key={f.title}
                  className="p-6 bg-white rounded-2xl shadow-sm border border-outline-variant flex items-center gap-4"
                >
                  <span className="material-symbols-outlined text-primary text-3xl">
                    {f.icon}
                  </span>
                  <div>
                    <h4 className="font-bold">{f.title}</h4>
                    <p className="text-sm text-on-surface-variant">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
