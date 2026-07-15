import React from "react";

const quickLinks = ["Privacy Policy", "Terms of Service", "Help Center"];
const providerLinks = [
  "Provider Portal",
  "Safety Standards",
  "Training Modules",
];

export default function Footer() {
  return (
    <footer className="bg-surface-container-high border-t border-outline-variant">
      <div className="w-full py-12 px-10 max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-base">
                home_health
              </span>
            </div>
            <span className="text-headline-md font-bold text-primary">
              ElderCare Connect
            </span>
          </div>
          <p className="text-on-surface-variant text-sm mt-4">
            © 2024 ElderCare Connect. Compassionate Care for Every Home.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h5 className="font-bold mb-6">Quick Links</h5>
          <ul className="flex flex-col gap-4">
            {quickLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="text-on-surface-variant hover:text-primary transition-colors"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Providers */}
        <div>
          <h5 className="font-bold mb-6">Providers</h5>
          <ul className="flex flex-col gap-4">
            {providerLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="text-on-surface-variant hover:text-primary transition-colors"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h5 className="font-bold mb-6">Contact Us</h5>
          <p className="text-on-surface-variant mb-4">
            Questions? We&apos;re here 24/7 to support your care journey.
          </p>
          <div className="flex gap-4">
            <a
              href="mailto:support@eldercare.com"
              aria-label="Email support"
              className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary/20 transition-colors"
            >
              <span className="material-symbols-outlined text-primary text-sm">
                mail
              </span>
            </a>
            <a
              href="tel:+1800000000"
              aria-label="Call support"
              className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary/20 transition-colors"
            >
              <span className="material-symbols-outlined text-primary text-sm">
                phone
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
