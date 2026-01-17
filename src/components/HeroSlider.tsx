import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import bdixImage from "/images/mineccraft/bdix/00a8e4a3edf9937c186dbecd009fd48d.jpg";
import inixImage from "/images/mineccraft/inix/b3e4d895f7bd734ec33e5e8fad156132.jpg";
import vpsImage from "/images/vps/unnamed.jpg";
import websiteImage from "/images/website/c9ba362cde3b0a462a67a2a483f087bc.jpg";

const slides = [
  {
    id: 1,
    title: "Minecraft BDIX",
    subtitle: "Ultra-Low Latency BDIX Gaming",
    price: "390",
    discount: "BDIX",
    image: bdixImage,
    features: ["Instant Setup", "1-20ms Latency", "24/7 Support"],
    link: "/minecraft-pricing",
  },
  {
    id: 2,
    title: "Minecraft India",
    subtitle: "Budget-Friendly NIXI Server",
    price: "180",
    discount: "India",
    image: inixImage,
    features: ["Budget Pricing", "Reliable Connection", "24/7 Support"],
    link: "/minecraft-pricing",
  },
  {
    id: 3,
    title: "VPS Hosting",
    subtitle: "High Performance Intel Servers",
    price: "700",
    discount: "Intel",
    image: vpsImage,
    features: ["Full Root Access", "SSD Storage", "99.9% Uptime"],
    link: "/vps-pricing",
  },
  {
    id: 4,
    title: "Web Hosting",
    subtitle: "Fast & Reliable LiteSpeed Hosting",
    price: "99",
    discount: "Popular",
    image: websiteImage,
    features: ["Free SSL", "Unlimited Bandwidth", "Daily Backup"],
    link: "/web-hosting-pricing",
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 2500); // Auto-slide every 2.5 seconds - faster rotation
    return () => clearInterval(interval);
  }, [currentSlide]);

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const slide = slides[currentSlide];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Video with Matrix Effect */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            filter: 'brightness(0.5) contrast(1.1)'
          }}
        >
          <source src="/bg.mp4" type="video/mp4" />
        </video>
        {/* Mobile: Darker overlay for text readability */}
        <div className="absolute inset-0 md:hidden bg-black/50" />
        {/* Desktop: Lighter gradient overlay to let video show */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-background/40 via-background/20 to-transparent" />
        
        {/* Matrix Effect Overlay */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500/20 to-transparent animate-pulse" />
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(34, 197, 94, 0.03) 2px, rgba(34, 197, 94, 0.03) 4px)',
            animation: 'matrixScan 4s linear infinite'
          }} />
        </div>
      </div>

      <style>{`
        @keyframes matrixRotate {
          0%, 100% { transform: scale(1.05) rotate(0deg); }
          50% { transform: scale(1.08) rotate(1deg); }
        }
        @keyframes matrixScan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .fade-in-1 { animation: fadeInUp 0.6s ease-out 0.1s forwards; opacity: 0; }
        .fade-in-2 { animation: fadeInUp 0.6s ease-out 0.3s forwards; opacity: 0; }
        .fade-in-3 { animation: fadeInUp 0.6s ease-out 0.5s forwards; opacity: 0; }
        .fade-in-4 { animation: fadeInUp 0.6s ease-out 0.7s forwards; opacity: 0; }
        .fade-in-5 { animation: fadeInUp 0.6s ease-out 0.9s forwards; opacity: 0; }
        .fade-in-6 { animation: fadeInUp 0.6s ease-out 1.1s forwards; opacity: 0; }
      `}</style>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 text-center flex flex-col items-center justify-center min-h-screen">
        <div key={slide.id} className="w-full flex flex-col items-center justify-center">
          {/* Discount Badge */}
          <span className="inline-block px-4 py-1.5 rounded-md text-sm font-medium bg-primary/20 text-primary border border-primary/40 mb-6 drop-shadow-lg fade-in-1">
            {slide.discount}
          </span>

          {/* Title */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4 tracking-wide drop-shadow-xl fade-in-2">
            <span className="text-gradient">{slide.title}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto drop-shadow-lg fade-in-3">
            {slide.subtitle}
          </p>

          {/* Price */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 mb-10 fade-in-4">
            <span className="text-muted-foreground text-sm sm:text-base drop-shadow-lg">Starting at</span>
            <span className="text-5xl sm:text-6xl md:text-7xl font-bold text-gradient drop-shadow-xl">৳{slide.price}</span>
            <span className="text-muted-foreground text-sm sm:text-base drop-shadow-lg">/month</span>
          </div>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-10 fade-in-5">
            {slide.features.map((feature) => (
              <span
                key={feature}
                className="px-4 sm:px-5 py-2 rounded-md bg-black/40 border border-primary/50 text-sm sm:text-base font-medium backdrop-blur-sm drop-shadow-lg text-foreground"
              >
                {feature}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-2 fade-in-6">
            <a
              href={slide.link}
              className="px-8 py-3 bg-primary text-black font-medium rounded-lg hover:bg-primary/90 transition-colors drop-shadow-lg"
            >
              View Plans
            </a>
            <a
              href="#"
              className="px-8 py-3 bg-black/60 text-foreground font-medium rounded-lg hover:bg-black/80 transition-colors border border-foreground/30 backdrop-blur-sm drop-shadow-lg"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 text-primary hover:text-primary/70 transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 text-primary hover:text-primary/70 transition-colors"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide
                ? "bg-primary w-8"
                : "bg-muted w-2 hover:bg-muted-foreground"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
