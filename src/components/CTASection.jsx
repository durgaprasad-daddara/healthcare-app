import React from "react";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-24 px-5 md:px-10">
      <div className="max-w-4xl mx-auto bg-primary text-on-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden soft-shadow">
        {/* Decorative blobs */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg
            viewBox="0 0 100 100"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
          >
            <circle cx="10" cy="10" r="20" fill="white" />
            <circle cx="90" cy="90" r="30" fill="white" />
          </svg>
        </div>

        <h2 className="text-headline-xl-mobile md:text-headline-xl font-bold mb-8 relative z-10">
          Give Your Family the Care They Deserve
        </h2>
        <p className="text-xl mb-12 opacity-90 relative z-10">
          Join thousands of families across the country who trust ElderCare
          Connect for their home healthcare needs.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
          <Link href="/register">
            <button
              id="cta-get-started-btn"
              className="h-16 px-10 bg-white text-primary rounded-2xl font-extrabold text-lg hover:bg-surface-container-low transition-all active:scale-95 cursor-pointer"
            >
              Get Started Now
            </button>
          </Link>
          <button
            id="cta-consultant-btn"
            className="h-16 px-10 border-2 border-white text-white rounded-2xl font-extrabold text-lg hover:bg-white/10 transition-all active:scale-95 cursor-pointer"
          >
            Speak to a Consultant
          </button>
        </div>
      </div>
    </section>
  );
}
