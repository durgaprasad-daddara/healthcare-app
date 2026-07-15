import React from "react";
import FadeIn from "@/components/FadeIn";

export default function SafetySection() {
  return (
    <section className="py-24 px-5 md:px-10 bg-surface-container-highest">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Safety Image */}
        <FadeIn>
          <div
            className="relative h-[400px] rounded-3xl overflow-hidden bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCoNTvofEo0pjNTu2nkgcxiQZZzaihe7G2OptusHSNpp6S-9ppK_3FzSY5KBOC-AtDpKJszyRh4mBQJhwIxdnzHnoTszFwmNIhcPGzZ9HoSNo5ngA_AoS8l1YNMMJw5tAsDNE0Pqaz-6NWvKlnKXD1D0vlmjljwB_G1cg_tzOSnqzeZqMBOIQCQmW4bQLyAZ5DczuDg_94YlPVD9RFbthMxkSO-DT1_7yN8HSPC77awmh1LxGHfxD7NRw')",
            }}
            aria-label="Professional medical credentials and digital tablets displayed on a white desk during background verification process"
          />
        </FadeIn>

        {/* Safety Content */}
        <FadeIn>
          <div>
            <h2 className="text-headline-lg font-semibold mb-8">
              Safety is Our Primary Promise
            </h2>
            <div className="space-y-8">
              {/* Background Verification */}
              <div className="flex gap-6">
                <div className="shrink-0 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-white">
                    gpp_good
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-2">
                    Background Verification
                  </h4>
                  <p className="text-on-surface-variant">
                    Every provider undergoes identity verification, criminal
                    record checks, and professional license validation through
                    national medical databases.
                  </p>
                </div>
              </div>

              {/* Medication Safety Policy */}
              <div className="flex gap-6 p-6 bg-error-container rounded-2xl">
                <div className="shrink-0 w-12 h-12 rounded-full bg-error flex items-center justify-center">
                  <span className="material-symbols-outlined text-white">
                    warning
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-xl text-on-error-container mb-2">
                    Medication Safety Policy
                  </h4>
                  <p className="text-on-error-container">
                    Our strict protocol ensures that nurses only administer
                    prescribed medications. No modifications to dosage are
                    permitted without a direct digital order from the
                    patient&apos;s primary physician.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
