import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const banners = [
  {
    id: 1,
    title: "Shop Holiday Deals",
    subtitle: "Up to 50% off on Electronics",
    bg: "from-secondary via-secondary/90 to-primary/20",
  },
  {
    id: 2,
    title: "New Fashion Arrivals",
    subtitle: "Fresh styles for the season",
    bg: "from-primary/30 via-secondary to-secondary",
  },
  {
    id: 3,
    title: "Home & Kitchen Sale",
    subtitle: "Transform your space for less",
    bg: "from-secondary to-primary/20",
  },
];

export const HeroBanner = () => {
  const [currentBanner, setCurrentBanner] = useState(0);

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  };

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <div className="relative h-[300px] md:h-[400px] overflow-hidden">
      <div 
        className={`absolute inset-0 bg-gradient-to-r ${banners[currentBanner].bg} transition-all duration-500`}
      />
      
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-header-foreground text-center px-4">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 animate-fade-in">
          {banners[currentBanner].title}
        </h1>
        <p className="text-lg md:text-xl opacity-90 mb-6">
          {banners[currentBanner].subtitle}
        </p>
        <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors">
          Shop Now
        </button>
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={prevBanner}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-card/80 hover:bg-card p-2 rounded-full shadow-lg transition-colors"
      >
        <ChevronLeft className="h-6 w-6 text-foreground" />
      </button>
      <button 
        onClick={nextBanner}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-card/80 hover:bg-card p-2 rounded-full shadow-lg transition-colors"
      >
        <ChevronRight className="h-6 w-6 text-foreground" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentBanner(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentBanner ? "w-8 bg-primary" : "w-2 bg-card/60"
            }`}
          />
        ))}
      </div>

      {/* Fade overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </div>
  );
};
