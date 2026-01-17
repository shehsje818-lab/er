import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Server, Globe } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollFadeCard from "@/components/ScrollFadeCard";
import minecraftHero from "@/assets/minecraft-hero.jpg";
import bdixImage from "/images/mineccraft/bdix/00a8e4a3edf9937c186dbecd009fd48d.jpg";
import inixImage from "/images/mineccraft/inix/b3e4d895f7bd734ec33e5e8fad156132.jpg";
import vpsImage from "/images/vps/unnamed.jpg";
import websiteImage from "/images/website/c9ba362cde3b0a462a67a2a483f087bc.jpg";

const DISCORD_URL = "https://discord.com/invite/6dFYMxgPbr";

// BDIX Minecraft Plans
const bdixPlans = [
  {
    name: "BDIX - 1 PREMIUM",
    price: "390",
    ram: "3GB",
    cpu: "150%",
    disk: "5GB",
    link: "https://billing.senxcloud.top/cart.php?a=confproduct&i=2",
  },
  {
    name: "BDIX - 2 PREMIUM",
    price: "520",
    ram: "4GB",
    cpu: "200%",
    disk: "10GB",
    popular: true,
    link: "https://billing.senxcloud.top/cart.php?a=confproduct&i=3",
  },
  {
    name: "BDIX - 3 PREMIUM",
    price: "780",
    ram: "6GB",
    cpu: "250%",
    disk: "15GB",
    link: "https://billing.senxcloud.top/cart.php?a=confproduct&i=4",
  },
  {
    name: "BDIX - 4 PREMIUM",
    price: "1040",
    ram: "8GB",
    cpu: "300%",
    disk: "20GB",
    link: "https://billing.senxcloud.top/cart.php?a=confproduct&i=5",
  },
  {
    name: "BDIX - 5 PREMIUM",
    price: "2080",
    ram: "16GB",
    cpu: "500%",
    disk: "30GB",
    link: "https://billing.senxcloud.top/cart.php?a=confproduct&i=7",
  },
  {
    name: "BDIX - 6 PREMIUM",
    price: "4160",
    ram: "32GB",
    cpu: "700%",
    disk: "40GB",
    link: "https://billing.senxcloud.top/cart.php?a=confproduct&i=8",
  },
];

// India (NIXI) Minecraft Plans
const indiaPlans = [
  {
    name: "IN - 1 BUDGET",
    price: "180",
    ram: "3GB",
    cpu: "150%",
    disk: "5GB",
    link: DISCORD_URL,
  },
  {
    name: "IN - 2 BUDGET",
    price: "240",
    ram: "4GB",
    cpu: "200%",
    disk: "10GB",
    popular: true,
    link: DISCORD_URL,
  },
  {
    name: "IN - 3 BUDGET",
    price: "360",
    ram: "6GB",
    cpu: "300%",
    disk: "15GB",
    link: DISCORD_URL,
  },
  {
    name: "IN - 4 BUDGET",
    price: "480",
    ram: "8GB",
    cpu: "400%",
    disk: "20GB",
    link: DISCORD_URL,
  },
  {
    name: "IN - 5 BUDGET",
    price: "960",
    ram: "16GB",
    cpu: "600%",
    disk: "30GB",
    link: DISCORD_URL,
  },
  {
    name: "IN - 6 BUDGET",
    price: "1920",
    ram: "32GB",
    cpu: "800%",
    disk: "40GB",
    link: DISCORD_URL,
  },
];

// Minecraft products for showcase
const minecraftProducts = [
  {
    name: "Minecraft BDIX Budget",
    description: "Unlimited CPU cores and BDIX network connectivity.",
    price: "300",
    label: "Starting",
    labelColor: "bg-primary",
    image: bdixImage,
    href: "/minecraft-pricing",
    features: ["Unlimited CPU", "BDIX Network", "24/7 Support"],
  },
  {
    name: "Minecraft India",
    description: "Budget-friendly India servers with great value.",
    price: "180",
    label: "Budget",
    labelColor: "bg-orange-500",
    image: inixImage,
    href: "/minecraft-pricing",
    features: ["Up to 600% CPU", "India Location", "Great Value"],
  },
  {
    name: "Minecraft BDIX Premium",
    description: "High-performance BDIX server with maximum resources.",
    price: "3900",
    label: "Premium",
    labelColor: "bg-yellow-500",
    image: bdixImage,
    href: "/minecraft-pricing",
    features: ["BDIX Network", "Priority Support", "Fast SSD"],
  },
];

// Other services
const otherServices = [
  {
    name: "Intel VPS",
    description: "High-performance Intel VPS with full root access and SSD storage.",
    price: "700",
    label: "Intel",
    labelColor: "bg-blue-500",
    image: vpsImage,
    href: "/vps-pricing",
    features: ["Full Root Access", "SSD Storage", "99.9% Uptime", "DDoS Protection", "Custom OS"],
  },
  {
    name: "Web Hosting",
    description: "Fast and reliable web hosting with LiteSpeed and unlimited features.",
    price: "99",
    label: "Popular",
    labelColor: "bg-purple-500",
    image: websiteImage,
    href: "/web-hosting-pricing",
    features: ["Free SSL", "LiteSpeed Server", "Unlimited Bandwidth", "Daily Backup", "99.9% Uptime"],
  },
];

type Plan = typeof bdixPlans[0];

const PlanCard = ({ plan, isIndia }: { plan: Plan; isIndia?: boolean }) => (
  <div
    className={`relative rounded-xl p-5 transition-all hover:scale-105 ${
      plan.popular
        ? "bg-card border-2 border-primary"
        : "bg-card border border-border hover:border-primary/40"
    }`}
  >
    {plan.popular && (
      <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
        Popular
      </span>
    )}

    <h3 className="text-base font-bold mb-2">{plan.name}</h3>

    <div className="mb-3">
      <span className="text-3xl font-black text-gradient">৳{plan.price}</span>
      <span className="text-muted-foreground text-sm">/mo</span>
    </div>

    <div className="space-y-1.5 mb-4 p-2 rounded-lg bg-background/50 text-sm">
      <div className="flex justify-between">
        <span className="text-muted-foreground">RAM</span>
        <span className="font-semibold">{plan.ram}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-muted-foreground">CPU</span>
        <span className="font-semibold">{plan.cpu}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-muted-foreground">Disk</span>
        <span className="font-semibold">{plan.disk}</span>
      </div>
    </div>

    <a
      href={plan.link}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full py-2.5 rounded-xl font-bold text-center bg-primary text-primary-foreground hover:opacity-90 transition-all text-sm"
    >
      {isIndia ? "Order via Discord" : "Buy Now"}
    </a>
  </div>
);

const GameServers = () => {
  const [activeTab, setActiveTab] = useState<"bdix" | "india">("bdix");

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-16 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-primary/20 text-primary border border-primary/30 mb-6">
              Game Server Hosting
            </span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              <span className="text-gradient">Minecraft</span> Server Hosting
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose your preferred server location for the best gaming experience.
            </p>
          </div>
        </section>

        {/* Minecraft Products Section */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Server className="w-6 h-6 text-primary" />
                <span className="text-primary text-sm font-semibold tracking-wider uppercase">
                  Minecraft Plans
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Choose Your <span className="text-gradient">Game Server</span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Premium BDIX hosting for all your favorite games. Ultra-low latency guaranteed.
              </p>
            </div>

            {/* Minecraft Product Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {minecraftProducts.map((product, index) => (
                <ScrollFadeCard key={product.name} delay={index * 100}>
                  <div className="group relative rounded-2xl border bg-card overflow-hidden transition-all duration-300 hover:border-primary/50 flex flex-col h-full">
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                      
                      {/* Label */}
                      <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${product.labelColor} text-white`}>
                        {product.label}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                      <p className="text-muted-foreground text-sm mb-4 flex-grow">{product.description}</p>

                      {/* Features */}
                      <ul className="space-y-2 mb-6">
                        {product.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm">
                            <Check className="w-4 h-4 text-primary flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Price & CTA */}
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div>
                          <span className="text-3xl font-black text-gradient">৳{product.price}</span>
                          <span className="text-muted-foreground text-sm ml-2">/month</span>
                        </div>
                        <Link
                          to={product.href}
                          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-all"
                        >
                          Get Started
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </ScrollFadeCard>
              ))}
            </div>
          </div>
        </section>

        {/* Minecraft Pricing Comparison Tabs */}
        <section className="py-12 px-4 bg-card/30">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-8">
              <Globe className="w-6 h-6 text-primary" />
              <span className="text-primary text-sm font-semibold tracking-wider uppercase">
                Full Pricing & Comparison
              </span>
            </div>

            {/* Tabs */}
            <div className="flex justify-center gap-4 mb-8">
              <button
                onClick={() => setActiveTab("bdix")}
                className={`px-8 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2 ${
                  activeTab === "bdix"
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border hover:bg-card/80"
                }`}
              >
                🇧🇩 BDIX Server (Bangladesh)
              </button>
              <button
                onClick={() => setActiveTab("india")}
                className={`px-8 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2 ${
                  activeTab === "india"
                    ? "bg-orange-600 text-white"
                    : "bg-card border border-border hover:bg-card/80"
                }`}
              >
                🇮🇳 NIXI Server (India)
              </button>
            </div>

            {/* Tab Description */}
            <div className="text-center mb-8">
              {activeTab === "bdix" ? (
                <p className="text-muted-foreground">
                  Ultra-low latency BDIX servers in Bangladesh • 1-20ms ping
                </p>
              ) : (
                <p className="text-muted-foreground">
                  Budget-friendly India servers • Order via Discord
                </p>
              )}
            </div>

            {/* BDIX Plans */}
            {activeTab === "bdix" && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {bdixPlans.map((plan, index) => (
                  <ScrollFadeCard key={plan.name} delay={index * 50}>
                    <PlanCard plan={plan} />
                  </ScrollFadeCard>
                ))}
              </div>
            )}

            {/* India Plans */}
            {activeTab === "india" && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {indiaPlans.map((plan, index) => (
                  <ScrollFadeCard key={plan.name} delay={index * 50}>
                    <PlanCard plan={plan} isIndia />
                  </ScrollFadeCard>
                ))}
              </div>
            )}

            {/* View Full Details Link */}
            <div className="text-center mt-8">
              <Link
                to="/minecraft-pricing"
                className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
              >
                View Full Details & More Plans
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* All Services */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Globe className="w-6 h-6 text-primary" />
                <span className="text-primary text-sm font-semibold tracking-wider uppercase">
                  All Products
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Hosting <span className="text-gradient">Solutions</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {otherServices.map((service, index) => (
                <ScrollFadeCard key={service.name} delay={index * 100}>
                  <div className="group relative rounded-2xl border bg-card overflow-hidden transition-all duration-300 hover:border-primary/50 flex flex-col h-full">
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                      
                      {/* Label */}
                      <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${service.labelColor} text-white`}>
                        {service.label}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-2xl font-bold mb-2">{service.name}</h3>
                      <p className="text-muted-foreground text-sm mb-4 flex-grow">{service.description}</p>

                      {/* Features */}
                      <ul className="space-y-2 mb-6">
                        {service.features.slice(0, 4).map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm">
                            <Check className="w-4 h-4 text-primary flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Price & CTA */}
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div>
                          <span className="text-3xl font-black text-gradient">৳{service.price}</span>
                          <span className="text-muted-foreground text-sm ml-2">/month</span>
                        </div>
                        <Link
                          to={service.href}
                          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition-all"
                        >
                          View Plans
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </ScrollFadeCard>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="p-12 bg-gradient-to-br from-card to-secondary rounded-3xl border border-border">
              <h2 className="text-3xl font-bold mb-4">
                Need Help <span className="text-gradient">Choosing</span>?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Contact us on Discord and we'll help you find the perfect hosting solution.
              </p>
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-base hover:opacity-90 transition-opacity"
              >
                Join Discord
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default GameServers;
