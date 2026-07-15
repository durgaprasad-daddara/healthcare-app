/**
 * Left sticky aside for the Provider Registration page.
 * Contains a hero image with overlay text and a "Why Partner With Us?" trust card.
 */

const trustPoints = [
  {
    icon: "calendar_today",
    title: "Flexible Schedule",
    desc: "Control your availability and work when it suits your lifestyle.",
  },
  {
    icon: "payments",
    title: "Track Earnings & History",
    desc: "Transparent pay scales and instant access to service records.",
  },
  {
    icon: "location_on",
    title: "Matched with Nearby Patients",
    desc: "Our smart algorithm reduces travel time and maximises impact.",
  },
  {
    icon: "star",
    title: "Build Your Reputation",
    desc: "Earn verified ratings and badges to attract premium assignments.",
  },
];

export default function ProviderAside() {
  return (
    <aside className="lg:w-2/5 w-full px-5 lg:px-0">
      <div className="lg:sticky lg:top-24 space-y-8">
        {/* Hero image */}
        <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-xl group">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4TaiB0jH_HUMBc4tDykeS9F9J5LdTA_o9CRTe6gNnMgQzHAKkeSYuqWnW0ggsIU7c8lLnqJHnOkbNaJ74IJRuVCWVwl5As_g_1Rw4anl62Z-AMaW8_at_WquvP3IiYa22wLwP5YmlQUjiu8HJYvhsMHktM0BRHN57-iGBnFXSfMMt_8S7p2nAJB1WwjpGASHsmi7b5R_7l0_5LIqa5OyFsGJfRNLGdAyjtHApFbTA2EtYB96bC8v1OQ"
            alt="A professional female nurse in teal scrubs smiling warmly in a bright modern clinic"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 text-white">
            <p className="text-headline-md font-semibold">
              Trusted by 5,000+ Professionals
            </p>
            <p className="text-body-md opacity-90">
              Join our network of elite caregivers.
            </p>
          </div>
        </div>

        {/* Trust card */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-surface-variant/50">
          <h3 className="text-headline-md font-semibold text-primary mb-6">
            Why Partner With Us?
          </h3>
          <ul className="space-y-6">
            {trustPoints.map((pt) => (
              <li key={pt.title} className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg shrink-0">
                  {pt.icon}
                </span>
                <div>
                  <p className="text-label-md font-semibold">{pt.title}</p>
                  <p className="text-on-surface-variant text-sm mt-1">
                    {pt.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
