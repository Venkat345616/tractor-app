import "./why-choose.css";

const features = [
  {
    title: "Trusted Agricultural Solutions",
    text: "Practical tractor and farming solutions built around real field needs.",
    icon: "shield",
  },
  {
    title: "Easy Farmer Access",
    text: "Simple digital access for farmers to find tractors, services and support.",
    icon: "access",
  },
  {
    title: "Smart Tractor Management",
    text: "Modern tools for smarter tractor use, maintenance and daily planning.",
    icon: "tractor",
  },
  {
    title: "Reliable After-Sales Support",
    text: "Dependable assistance and service support when you need it most.",
    icon: "support",
  },
];

function FeatureIcon({ type }) {
  if (type === "shield") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 5.5 5.7v5.1c0 4.2 2.7 7.9 6.5 9.2 3.8-1.3 6.5-5 6.5-9.2V5.7L12 3Z" />
        <path d="m9.2 12.1 1.8 1.8 3.9-4" />
      </svg>
    );
  }
  if (type === "access") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="7" r="3" />
        <path d="M5.5 20c.5-4 3-6.2 6.5-6.2s6 2.2 6.5 6.2" />
        <path d="M18 4v4M16 6h4" />
      </svg>
    );
  }
  if (type === "tractor") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 14h10l2-5h4l2 5h-3M8 14v3M15 14v3" />
        <circle cx="6" cy="18" r="2.5" />
        <circle cx="17" cy="18" r="2.5" />
        <path d="M8 9h4M10 6h3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 4h14v11H9l-4 4V4Z" />
      <path d="M8.5 8.5h7M8.5 11.5h4.5" />
      <circle cx="18" cy="18" r="3" />
      <path d="M18 16.5v3M16.5 18h3" />
    </svg>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="why-choose" aria-labelledby="why-choose-title">
      <div className="why-choose-inner">
        <div className="section-heading">
          <span>THE TRACTOR ADVANTAGE</span>
          <h2 id="why-choose-title">WHY CHOOSE US</h2>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <div className="feature-icon">
                <FeatureIcon type={feature.icon} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
