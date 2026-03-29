import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bakery.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Fresh bakery goods"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-background/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-2xl">
          <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-4 animate-fade-in-up">
            Artisan Bakery & Patisserie
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight text-foreground mb-6 animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
            Baked with
            <span className="italic text-primary"> Love</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-muted-foreground max-w-lg mb-10 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            Handcrafted pastries, freshly baked breads, and delicate confections made daily with the finest ingredients.
          </p>
          <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: "0.45s" }}>
            <Link
              to="/shop"
              className="inline-block px-8 py-4 bg-primary text-primary-foreground font-body text-sm tracking-wide rounded-full hover:opacity-90 transition-opacity duration-300"
            >
              Shop Now
            </Link>
            <Link
              to="/about"
              className="inline-block px-8 py-4 border border-foreground/20 text-foreground font-body text-sm tracking-wide rounded-full hover:bg-foreground/5 transition-colors duration-300"
            >
              Our Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
