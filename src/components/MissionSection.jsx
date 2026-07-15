import React from "react";
import FadeIn from "@/components/FadeIn";

const missionCards = [
  {
    id: "patients",
    iconBg: "bg-primary-fixed",
    icon: "family_restroom",
    iconColor: "text-primary",
    title: "Patients & Families",
    description:
      "Peace of mind for relatives through transparent monitoring and certified medical support at home.",
  },
  {
    id: "providers",
    iconBg: "bg-secondary-fixed",
    icon: "stethoscope",
    iconColor: "text-secondary",
    title: "Nurses & Doctors",
    description:
      "Empowering healthcare workers with flexible schedules and a platform to build local professional practices.",
  },
  {
    id: "safety",
    iconBg: "bg-tertiary-fixed",
    icon: "task_alt",
    iconColor: "text-tertiary",
    title: "Verified & Safe",
    description:
      "Rigorous background checks and medical credential verification for every single provider on our platform.",
  },
];

export default function MissionSection() {
  return (
    <section
      id="about"
      className="bg-surface-container-low py-20 px-5 md:px-10"
    >
      <div className="max-w-[1280px] mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-headline-lg font-semibold text-primary mb-4">
              Our Mission
            </h2>
            <p className="text-body-lg text-on-surface-variant max-w-3xl mx-auto">
              To simplify and secure home-based medical care for seniors by
              leveraging technology to connect them with the most qualified
              local healthcare professionals.
            </p>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {missionCards.map((card) => (
              <div
                key={card.id}
                className="bg-surface p-8 rounded-2xl soft-shadow flex flex-col items-start gap-4"
              >
                <div
                  className={`w-14 h-14 ${card.iconBg} rounded-xl flex items-center justify-center`}
                >
                  <span
                    className={`material-symbols-outlined ${card.iconColor} text-3xl`}
                  >
                    {card.icon}
                  </span>
                </div>
                <h3 className="text-headline-md font-semibold">{card.title}</h3>
                <p className="text-on-surface-variant">{card.description}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
