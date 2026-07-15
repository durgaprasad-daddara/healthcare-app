import Link from "next/link";
import AuthHeader from "@/components/AuthHeader";
import Footer from "@/components/Footer";

const benefits = [
  {
    icon: "verified_user",
    title: "Verified caregivers",
    description: "Every nurse and doctor is screened before they join our network.",
  },
  {
    icon: "monitor_heart",
    title: "Live care updates",
    description: "Track visit progress, health notes, and next steps from one place.",
  },
  {
    icon: "calendar_month",
    title: "Flexible scheduling",
    description: "Book same-day care or plan ahead with appointments that fit your routine.",
  },
];

const inputClass =
  "w-full h-12 px-4 rounded-xl bg-white border border-outline-variant text-body-md " +
  "focus:outline-none focus:border-2 focus:border-primary transition-all";

const selectClass =
  "w-full h-12 px-4 rounded-xl bg-white border border-outline-variant text-body-md " +
  "focus:outline-none focus:border-2 focus:border-primary transition-all";

export const metadata = {
  title: "Create Your Account | ElderCare Connect",
  description:
    "Register for family care services and connect with trusted home healthcare professionals.",
};

export default function UserRegisterPage() {
  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col">
      <AuthHeader />

      <main className="grow flex flex-col lg:flex-row max-w-[1280px] mx-auto w-full lg:px-10 md:py-12 gap-8">
        <aside className="lg:w-2/5 w-full px-5 lg:px-0">
          <div className="lg:sticky lg:top-24 space-y-8">
            <div className="relative rounded-2xl overflow-hidden aspect-4/5 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80"
                alt="A caregiver speaking warmly with an elderly patient"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-headline-md font-semibold">
                  Trusted care for your whole family
                </p>
                <p className="text-body-md mt-2 opacity-90">
                  Connect with verified healthcare professionals from the comfort of home.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-surface-variant/50">
              <h3 className="text-headline-md font-semibold text-primary mb-6">
                Why families choose us
              </h3>
              <ul className="space-y-5">
                {benefits.map((benefit) => (
                  <li key={benefit.title} className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg shrink-0">
                      {benefit.icon}
                    </span>
                    <div>
                      <p className="text-label-md font-semibold text-on-surface">
                        {benefit.title}
                      </p>
                      <p className="text-sm text-on-surface-variant mt-1">
                        {benefit.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        <section className="lg:w-3/5 w-full px-5 lg:px-0">
          <div className="bg-white p-8 md:p-12 rounded-2xl custom-shadow border border-surface-variant/30">
            <header className="mb-8">
              <p className="text-label-md font-semibold uppercase tracking-[0.2em] text-primary mb-3">
                Create account
              </p>
              <h1 className="text-headline-xl font-bold text-on-surface mb-2">
                Create your family care account
              </h1>
              <p className="text-body-lg text-on-surface-variant">
                Book trusted care for yourself or a loved one in just a few steps.
              </p>
            </header>

            <form className="space-y-8">
              <section className="space-y-6">
                <h2 className="text-headline-md font-semibold text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined">account_circle</span>
                  Account details
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label htmlFor="full-name" className="text-label-md font-semibold">
                      Full name
                    </label>
                    <input
                      id="full-name"
                      type="text"
                      placeholder="Enter your full name"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-label-md font-semibold">
                      Email address
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="name@example.com"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="mobile" className="text-label-md font-semibold">
                      Mobile number
                    </label>
                    <input
                      id="mobile"
                      type="tel"
                      placeholder="(555) 000-0000"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="password" className="text-label-md font-semibold">
                      Password
                    </label>
                    <input
                      id="password"
                      type="password"
                      placeholder="Create a secure password"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="confirm-password" className="text-label-md font-semibold">
                      Confirm password
                    </label>
                    <input
                      id="confirm-password"
                      type="password"
                      placeholder="Re-enter your password"
                      className={inputClass}
                      required
                    />
                  </div>
                </div>
              </section>

              <section className="bg-surface-container-low p-6 rounded-2xl border border-surface-variant/50">
                <p className="text-label-md font-semibold text-primary mb-4">
                  Who is this care for?
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <label className="flex-1 rounded-xl border border-outline-variant bg-white p-4 flex items-center gap-3 cursor-pointer hover:border-primary transition-all">
                    <input
                      type="radio"
                      name="care-for"
                      value="self"
                      className="accent-primary h-4 w-4"
                      defaultChecked
                    />
                    <span className="material-symbols-outlined text-primary">person</span>
                    <span className="text-label-md font-semibold">For myself</span>
                  </label>

                  <label className="flex-1 rounded-xl border border-outline-variant bg-white p-4 flex items-center gap-3 cursor-pointer hover:border-primary transition-all">
                    <input
                      type="radio"
                      name="care-for"
                      value="family"
                      className="accent-primary h-4 w-4"
                    />
                    <span className="material-symbols-outlined text-primary">family_history</span>
                    <span className="text-label-md font-semibold">For a family member</span>
                  </label>
                </div>
              </section>

              <section className="space-y-6">
                <h2 className="text-headline-md font-semibold text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined">medical_information</span>
                  Patient profile
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="patient-name" className="text-label-md font-semibold">
                      Patient full name
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      placeholder="Full name"
                      className={inputClass}
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="dob" className="text-label-md font-semibold">
                      Date of birth
                    </label>
                    <input id="dob" type="date" className={inputClass} />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="gender" className="text-label-md font-semibold">
                      Gender
                    </label>
                    <select id="gender" className={selectClass}>
                      <option value="">Select gender</option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                      <option>Prefer not to say</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="relationship" className="text-label-md font-semibold">
                      Relationship
                    </label>
                    <select id="relationship" className={selectClass}>
                      <option value="">Select relationship</option>
                      <option>Parent</option>
                      <option>Grandparent</option>
                      <option>Spouse</option>
                      <option>Sibling</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label htmlFor="address" className="text-label-md font-semibold">
                      Home address
                    </label>
                    <input
                      id="address"
                      type="text"
                      placeholder="123 Care Street, Suite 100"
                      className={inputClass}
                    />
                  </div>

                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label htmlFor="emergency-contact" className="text-label-md font-semibold">
                      Emergency contact
                    </label>
                    <input
                      id="emergency-contact"
                      type="text"
                      placeholder="Jane Doe — 555-9999"
                      className={inputClass}
                    />
                  </div>
                </div>
              </section>

              <section className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/30 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-headline-md font-semibold text-on-surface">
                    Health info (optional)
                  </h2>
                  <span className="rounded-full bg-primary/10 text-primary px-3 py-1 text-sm font-semibold">
                    Can be completed later
                  </span>
                </div>

                <div className="space-y-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="allergies" className="text-label-md font-semibold">
                      Known allergies
                    </label>
                    <textarea
                      id="allergies"
                      rows="2"
                      placeholder="e.g., Penicillin, Latex"
                      className="w-full p-4 rounded-xl bg-white border border-outline-variant text-body-md focus:outline-none focus:border-2 focus:border-primary transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="medications" className="text-label-md font-semibold">
                        Current medications
                      </label>
                      <textarea
                        id="medications"
                        rows="2"
                        placeholder="List active medications"
                        className="w-full p-4 rounded-xl bg-white border border-outline-variant text-body-md focus:outline-none focus:border-2 focus:border-primary transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="conditions" className="text-label-md font-semibold">
                        Medical conditions
                      </label>
                      <textarea
                        id="conditions"
                        rows="2"
                        placeholder="e.g., Diabetes, Hypertension"
                        className="w-full p-4 rounded-xl bg-white border border-outline-variant text-body-md focus:outline-none focus:border-2 focus:border-primary transition-all"
                      />
                    </div>
                  </div>
                </div>
              </section>

              <section className="space-y-6">
                <h2 className="text-headline-md font-semibold text-on-surface">
                  Preferences
                </h2>

                <div className="space-y-4">
                  <label className="text-label-md font-semibold">
                    Preferred provider gender
                  </label>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      className="px-6 py-3 rounded-full border-2 border-outline-variant font-semibold text-label-md text-on-surface-variant hover:border-primary hover:text-primary transition-all"
                    >
                      Male
                    </button>
                    <button
                      type="button"
                      className="px-6 py-3 rounded-full border-2 border-outline-variant font-semibold text-label-md text-on-surface-variant hover:border-primary hover:text-primary transition-all"
                    >
                      Female
                    </button>
                    <button
                      type="button"
                      className="px-6 py-3 rounded-full border-2 border-primary bg-primary-container text-on-primary-container font-semibold text-label-md"
                    >
                      No preference
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-label-md font-semibold">
                    Preferred visit type
                  </label>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      className="px-6 py-3 rounded-full border-2 border-primary bg-primary-container text-on-primary-container font-semibold text-label-md"
                    >
                      In-home visit
                    </button>
                    <button
                      type="button"
                      className="px-6 py-3 rounded-full border-2 border-outline-variant font-semibold text-label-md text-on-surface-variant hover:border-primary hover:text-primary transition-all"
                    >
                      Virtual consultation
                    </button>
                    <button
                      type="button"
                      className="px-6 py-3 rounded-full border-2 border-outline-variant font-semibold text-label-md text-on-surface-variant hover:border-primary hover:text-primary transition-all"
                    >
                      Hybrid
                    </button>
                  </div>
                </div>
              </section>

              <section className="space-y-4 border-t border-outline-variant pt-6">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-1 h-5 w-5 rounded border-outline-variant text-primary focus:ring-primary"
                    required
                  />
                  <span className="text-body-md text-on-surface-variant">
                    I agree to the{" "}
                    <Link href="#" className="text-primary underline">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link href="#" className="text-primary underline">
                      Privacy Policy
                    </Link>.
                  </span>
                </label>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-1 h-5 w-5 rounded border-outline-variant text-primary focus:ring-primary"
                  />
                  <span className="text-body-md text-on-surface-variant">
                    I consent to the{" "}
                    <Link href="#" className="text-primary underline">
                      Medication Policy
                    </Link>{" "}
                    for professional care assistance.
                  </span>
                </label>
              </section>

              <div className="flex flex-col gap-4 pt-4">
                <button
                  type="submit"
                  className="w-full h-14 rounded-xl bg-primary text-on-primary font-semibold text-label-md hover:bg-primary-container transition-all active:scale-95"
                >
                  Create account
                </button>

                <p className="text-center text-body-md text-on-surface-variant">
                  Already have an account?{" "}
                  <Link href="/login" className="text-primary font-bold hover:underline">
                    Log in
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
