import ScrollFadeCard from "./ScrollFadeCard";

const features = [
  {
    icon: "⚡",
    title: "Fast Deployment",
    description: "Deploy servers automatically in under 60 seconds.",
  },
  {
    icon: "🖥️",
    title: "BDIX Network",
    description: "Low latency (1-20ms) with direct BDIX connectivity for Bangladesh.",
  },
  {
    icon: "🛡️",
    title: "Security",
    description: "DDoS protection, automated backups, and 24/7 monitoring.",
  },
  {
    icon: "💬",
    title: "Support",
    description: "Technical support available 24/7 for assistance.",
  },
];

const Features = () => {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-primary text-xs font-semibold tracking-wider uppercase mb-4 block">
            Platform Features
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Key <span className="text-primary">Features</span>
          </h2>
          <p className="text-muted-foreground text-base max-w-2xl mx-auto">
            Reliable hosting infrastructure with direct BDIX connectivity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, index) => (
            <ScrollFadeCard key={feature.title} delay={index * 80}>
              <div
                className="group p-6 bg-card border border-border hover:border-primary/40 transition-colors h-full rounded-lg"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-sm font-semibold mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            </ScrollFadeCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
