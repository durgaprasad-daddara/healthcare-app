"use client";

import { useState, useRef } from "react";
import Link from "next/link";

/* ─── Constants ──────────────────────────────────────────────── */

const ALL_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const INITIAL_SCHEDULE = ALL_DAYS.slice(0, 1).map((day) => ({
  day,
  from: "09:00",
  to: "17:00",
  available: true,
}));

const UPLOAD_FIELDS = [
  {
    id: "license",
    label: "Nursing/Medical License",
    icon: "upload_file",
    hint: "PDF or Image, max 5 MB",
  },
  {
    id: "certificate",
    label: "Registration Certificate",
    icon: "badge",
    hint: "PDF or Image, max 5 MB",
  },
  {
    id: "govId",
    label: "Government ID (Passport / Driving Licence)",
    icon: "id_card",
    hint: "Front & Back, PDF or Image",
  },
  {
    id: "photo",
    label: "Professional Profile Photo",
    icon: "add_a_photo",
    hint: "High resolution JPG / PNG",
  },
];

/* ─── Shared input classes ───────────────────────────────────── */
const inputCls =
  "w-full h-12 px-4 rounded-xl bg-white border border-outline-variant text-body-md " +
  "focus:outline-none focus:border-2 focus:border-primary transition-all";

const selectCls =
  "w-full h-12 px-4 rounded-xl bg-white border border-outline-variant text-body-md " +
  "focus:outline-none focus:border-2 focus:border-primary transition-all";

/* ─── Component ──────────────────────────────────────────────── */

export default function ProviderForm() {
  /* Account details */
  const [account, setAccount] = useState({
    fullname: "",
    email: "",
    mobile: "",
    password: "",
    confirm_password: "",
  });

  /* Provider type toggle */
  const [providerType, setProviderType] = useState("Nurse");

  /* Professional details */
  const [professional, setProfessional] = useState({
    exp: "",
    specialization: "",
    languages: "",
    address: "",
    bio: "",
  });

  /* File uploads */
  const [uploadedFiles, setUploadedFiles] = useState({});
  const fileInputRefs = useRef({});

  const handleFileChange = (fieldId, e) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFiles((prev) => ({ ...prev, [fieldId]: file.name }));
    }
  };

  /* Schedule */
  const [schedule, setSchedule] = useState(INITIAL_SCHEDULE);

  const toggleAvailability = (idx) =>
    setSchedule((prev) =>
      prev.map((row, i) =>
        i === idx ? { ...row, available: !row.available } : row
      )
    );

  const updateTime = (idx, field, value) =>
    setSchedule((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, [field]: value } : row))
    );

  const addDay = () => {
    const existingDays = schedule.map((r) => r.day);
    const nextDay = ALL_DAYS.find((d) => !existingDays.includes(d));
    if (nextDay) {
      setSchedule((prev) => [
        ...prev,
        { day: nextDay, from: "09:00", to: "17:00", available: true },
      ]);
    }
  };

  const removeDay = (idx) =>
    setSchedule((prev) => prev.filter((_, i) => i !== idx));

  /* Booking preferences */
  const [bookingPrefs, setBookingPrefs] = useState({
    instant: false,
    scheduled: true,
    custom: false,
  });

  /* Consent */
  const [consents, setConsents] = useState({
    credentials: false,
    terms: false,
    noNarcotics: false,
  });

  /* Submit */
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const allConsented = Object.values(consents).every(Boolean);
  const remainingDays = ALL_DAYS.filter(
    (d) => !schedule.map((r) => r.day).includes(d)
  );

  return (
    <section className="lg:w-3/5 w-full px-5 lg:px-0">
      <div className="bg-white p-8 md:p-12 rounded-2xl custom-shadow border border-surface-variant/30">
        {/* Form header */}
        <header className="mb-10">
          <h1 className="text-headline-xl font-bold text-on-surface mb-2">
            Join ElderCare Connect
          </h1>
          <p className="text-body-lg text-on-surface-variant">
            Complete your professional profile. Our team will verify your
            credentials within 48–72 hours.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-12" noValidate>
          {/* ── Section 1: Account Details ───────────────────── */}
          <fieldset className="space-y-6">
            <legend className="text-headline-md font-semibold text-primary flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined">account_circle</span>
              Account Details
            </legend>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="flex flex-col gap-2">
                <label htmlFor="fullname" className="text-label-md font-semibold">
                  Full Name (As per ID)
                </label>
                <input
                  id="fullname"
                  type="text"
                  placeholder="Dr. Jane Smith"
                  className={inputCls}
                  value={account.fullname}
                  onChange={(e) =>
                    setAccount({ ...account, fullname: e.target.value })
                  }
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-label-md font-semibold">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="jane.smith@hospital.com"
                  className={inputCls}
                  value={account.email}
                  onChange={(e) =>
                    setAccount({ ...account, email: e.target.value })
                  }
                />
              </div>

              {/* Mobile */}
              <div className="flex flex-col gap-2">
                <label htmlFor="mobile" className="text-label-md font-semibold">
                  Mobile Number
                </label>
                <input
                  id="mobile"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  className={inputCls}
                  value={account.mobile}
                  onChange={(e) =>
                    setAccount({ ...account, mobile: e.target.value })
                  }
                />
              </div>

              {/* Password */}
              <div className="flex flex-col gap-2">
                <label htmlFor="password" className="text-label-md font-semibold">
                  Create Password
                </label>
                <input
                  id="password"
                  type="password"
                  className={inputCls}
                  value={account.password}
                  onChange={(e) =>
                    setAccount({ ...account, password: e.target.value })
                  }
                />
              </div>

              {/* Confirm Password */}
              <div className="flex flex-col gap-2 md:col-span-2">
                <label
                  htmlFor="confirm_password"
                  className="text-label-md font-semibold"
                >
                  Confirm Password
                </label>
                <input
                  id="confirm_password"
                  type="password"
                  className={inputCls}
                  value={account.confirm_password}
                  onChange={(e) =>
                    setAccount({ ...account, confirm_password: e.target.value })
                  }
                />
              </div>
            </div>
          </fieldset>

          <hr className="border-surface-variant" />

          {/* ── Section 2: Professional Designation ─────────── */}
          <fieldset className="space-y-6">
            <legend className="text-headline-md font-semibold text-primary flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined">
                medical_information
              </span>
              Professional Designation
            </legend>

            <div className="flex bg-surface-container p-1 rounded-2xl w-full max-w-xs">
              {["Nurse", "Doctor"].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setProviderType(type)}
                  className={`flex-1 py-3 text-label-md font-semibold rounded-xl transition-all ${
                    providerType === type
                      ? "bg-white shadow-sm text-primary"
                      : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </fieldset>

          {/* ── Section 3: Professional Details ─────────────── */}
          <fieldset className="space-y-6">
            <legend className="text-headline-md font-semibold text-primary flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined">work</span>
              Professional Details
            </legend>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Experience */}
              <div className="flex flex-col gap-2">
                <label htmlFor="exp" className="text-label-md font-semibold">
                  Years of Experience
                </label>
                <input
                  id="exp"
                  type="number"
                  placeholder="e.g. 8"
                  min="0"
                  className={inputCls}
                  value={professional.exp}
                  onChange={(e) =>
                    setProfessional({ ...professional, exp: e.target.value })
                  }
                />
              </div>

              {/* Specialization */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="specialization"
                  className="text-label-md font-semibold"
                >
                  Specialization
                </label>
                <select
                  id="specialization"
                  className={selectCls}
                  value={professional.specialization}
                  onChange={(e) =>
                    setProfessional({
                      ...professional,
                      specialization: e.target.value,
                    })
                  }
                >
                  <option value="">Select Primary Specialty</option>
                  <option>Geriatrics</option>
                  <option>Cardiology</option>
                  <option>Palliative Care</option>
                  <option>General Practice</option>
                </select>
              </div>

              {/* Languages */}
              <div className="flex flex-col gap-2 md:col-span-2">
                <label
                  htmlFor="languages"
                  className="text-label-md font-semibold"
                >
                  Languages Spoken{" "}
                  <span className="font-normal text-on-surface-variant">
                    (Comma separated)
                  </span>
                </label>
                <input
                  id="languages"
                  type="text"
                  placeholder="English, Spanish, etc."
                  className={inputCls}
                  value={professional.languages}
                  onChange={(e) =>
                    setProfessional({
                      ...professional,
                      languages: e.target.value,
                    })
                  }
                />
              </div>

              {/* Address */}
              <div className="flex flex-col gap-2 md:col-span-2">
                <label
                  htmlFor="address"
                  className="text-label-md font-semibold"
                >
                  Service Area / Address
                </label>
                <div className="relative">
                  <input
                    id="address"
                    type="text"
                    placeholder="Start typing your primary city or neighbourhood"
                    className={`${inputCls} pl-12`}
                    value={professional.address}
                    onChange={(e) =>
                      setProfessional({
                        ...professional,
                        address: e.target.value,
                      })
                    }
                  />
                  <span className="material-symbols-outlined absolute left-4 top-3 text-primary pointer-events-none">
                    location_on
                  </span>
                </div>
              </div>

              {/* Bio */}
              <div className="flex flex-col gap-2 md:col-span-2">
                <label htmlFor="bio" className="text-label-md font-semibold">
                  Professional Bio
                </label>
                <textarea
                  id="bio"
                  rows={4}
                  placeholder="Briefly describe your approach to elderly care and patient interaction..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-outline-variant text-body-md focus:outline-none focus:border-2 focus:border-primary transition-all resize-none"
                  value={professional.bio}
                  onChange={(e) =>
                    setProfessional({ ...professional, bio: e.target.value })
                  }
                />
              </div>
            </div>
          </fieldset>

          {/* ── Section 4: Verification Documents ───────────── */}
          <fieldset className="space-y-6 bg-primary/5 p-8 rounded-2xl border-2 border-dashed border-primary/20">
            <legend className="text-headline-md font-semibold text-primary flex items-center gap-2 px-2">
              <span className="material-symbols-outlined">verified</span>
              Verification Documents
            </legend>
            <p className="text-sm text-on-surface-variant italic">
              Identity and professional credentials must be verified before
              platform activation.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {UPLOAD_FIELDS.map((field) => {
                const fileName = uploadedFiles[field.id];
                return (
                  <div key={field.id} className="flex flex-col gap-2">
                    <span className="text-label-md font-semibold">
                      {field.label}
                    </span>
                    <label
                      htmlFor={`upload-${field.id}`}
                      className={`flex flex-col items-center justify-center h-32 w-full border-2 border-dotted rounded-xl cursor-pointer transition-colors ${
                        fileName
                          ? "bg-primary/10 border-primary"
                          : "border-outline-variant bg-surface-container-low hover:bg-white"
                      }`}
                    >
                      <span className="material-symbols-outlined text-primary text-3xl">
                        {fileName ? "check_circle" : field.icon}
                      </span>
                      <span className="text-xs text-on-surface-variant mt-2 px-2 text-center break-all">
                        {fileName ? `Selected: ${fileName}` : field.hint}
                      </span>
                      <input
                        id={`upload-${field.id}`}
                        type="file"
                        className="hidden"
                        ref={(el) => {
                          fileInputRefs.current[field.id] = el;
                        }}
                        onChange={(e) => handleFileChange(field.id, e)}
                      />
                    </label>
                  </div>
                );
              })}
            </div>
          </fieldset>

          {/* ── Section 5: Availability ──────────────────────── */}
          <fieldset className="space-y-6">
            <legend className="text-headline-md font-semibold text-primary flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined">schedule</span>
              Availability &amp; Bookings
            </legend>

            {/* Weekly schedule */}
            <div className="space-y-3">
              <span className="text-label-md font-semibold block">
                Weekly Schedule
              </span>

              {schedule.map((row, idx) => (
                <div
                  key={row.day}
                  className="flex flex-wrap items-center gap-4 bg-surface p-4 rounded-xl"
                >
                  <span className="w-24 text-label-md font-semibold shrink-0">
                    {row.day}
                  </span>

                  <input
                    type="time"
                    value={row.from}
                    disabled={!row.available}
                    onChange={(e) => updateTime(idx, "from", e.target.value)}
                    className="border border-outline-variant rounded-lg px-2 py-1 text-sm disabled:opacity-40"
                  />
                  <span className="text-on-surface-variant text-sm">to</span>
                  <input
                    type="time"
                    value={row.to}
                    disabled={!row.available}
                    onChange={(e) => updateTime(idx, "to", e.target.value)}
                    className="border border-outline-variant rounded-lg px-2 py-1 text-sm disabled:opacity-40"
                  />

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={row.available}
                      onChange={() => toggleAvailability(idx)}
                      className="w-4 h-4 rounded accent-primary"
                    />
                    <span className="text-sm">Available</span>
                  </label>

                  {/* Delete day — only show when more than one row exists */}
                  {schedule.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeDay(idx)}
                      title={`Remove ${row.day}`}
                      className="ml-auto p-1.5 rounded-lg text-error hover:bg-error-container transition-colors"
                    >
                      <span className="material-symbols-outlined text-base leading-none">
                        delete
                      </span>
                    </button>
                  )}
                </div>
              ))}

              {/* Add more days */}
              {remainingDays.length > 0 && (
                <button
                  type="button"
                  onClick={addDay}
                  className="text-primary text-label-md text-sm flex items-center gap-1 hover:underline"
                >
                  <span className="material-symbols-outlined text-sm">add</span>
                  Add {remainingDays[0]}…
                </button>
              )}
            </div>

            {/* Booking preferences */}
            <div className="space-y-3 pt-4">
              <span className="text-label-md font-semibold block">
                Booking Preferences
              </span>
              <div className="flex flex-wrap gap-6">
                {[
                  { key: "instant", label: "Instant Booking" },
                  { key: "scheduled", label: "Scheduled Appointments" },
                  { key: "custom", label: "Custom Inquiries" },
                ].map(({ key, label }) => (
                  <label
                    key={key}
                    className="flex items-center gap-3 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={bookingPrefs[key]}
                      onChange={() =>
                        setBookingPrefs((p) => ({ ...p, [key]: !p[key] }))
                      }
                      className="w-6 h-6 rounded accent-primary"
                    />
                    <span className="text-body-md">{label}</span>
                  </label>
                ))}
              </div>
            </div>
          </fieldset>

          {/* ── Section 6: Consent ──────────────────────────── */}
          <fieldset className="space-y-4 pt-8 border-t border-surface-variant">
            <legend className="sr-only">Consent and Legal Agreements</legend>

            {[
              {
                key: "credentials",
                text: "I hereby certify that all documents uploaded are original and valid professional credentials.",
              },
              {
                key: "terms",
                text: null, // rendered as JSX below
              },
              {
                key: "noNarcotics",
                text: "I acknowledge that ElderCare Connect does not facilitate prescription medication delivery or narcotic administration services.",
              },
            ].map(({ key, text }) => (
              <label
                key={key}
                className="flex items-start gap-4 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={consents[key]}
                  onChange={() =>
                    setConsents((c) => ({ ...c, [key]: !c[key] }))
                  }
                  className="mt-1 w-5 h-5 rounded accent-primary shrink-0"
                />
                <span className="text-sm text-on-surface-variant group-hover:text-on-surface">
                  {key === "terms" ? (
                    <>
                      I have read and agree to the{" "}
                      <a href="#" className="text-primary underline">
                        Terms of Service
                      </a>
                      ,{" "}
                      <a href="#" className="text-primary underline">
                        Privacy Policy
                      </a>
                      , and{" "}
                      <a href="#" className="text-primary underline">
                        Code of Professional Conduct
                      </a>
                      .
                    </>
                  ) : (
                    text
                  )}
                </span>
              </label>
            ))}
          </fieldset>

          {/* ── Submit ───────────────────────────────────────── */}
          <footer className="pt-8 space-y-6">
            <button
              id="provider-submit-btn"
              type="submit"
              disabled={!allConsented}
              className="w-full h-14 bg-primary text-on-primary rounded-full text-headline-md font-semibold hover:bg-primary-container shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Application for Verification
              <span className="material-symbols-outlined">how_to_reg</span>
            </button>

            {/* Feedback banner */}
            {submitted && (
              <div className="flex items-center gap-3 bg-primary/10 border border-primary/20 text-primary px-4 py-3 rounded-xl text-sm font-semibold animate-pulse">
                <span className="material-symbols-outlined text-base">
                  check_circle
                </span>
                Application submitted! We&apos;ll review your credentials within
                48–72 hours.
              </div>
            )}

            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
              <div className="flex items-center gap-2 text-on-surface-variant bg-surface p-3 rounded-lg border border-outline-variant/30">
                <span className="material-symbols-outlined text-tertiary-container">
                  info
                </span>
                Application Status:{" "}
                <span className="font-bold ml-1">
                  {submitted ? "Under Review" : "Pending Submission"}
                </span>
              </div>
              <p className="text-on-surface-variant">
                Already registered?{" "}
                <Link
                  href="/login"
                  className="text-primary font-bold hover:underline"
                >
                  Log In Here
                </Link>
              </p>
            </div>
          </footer>
        </form>
      </div>
    </section>
  );
}
