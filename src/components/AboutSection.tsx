const AboutSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left - Text */}
          <div>
            <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">
              Our Story
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-6">
              Crafted with Passion Since Day One
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-6">
              At Whiffle, every loaf, pastry, and treat is made by hand using time-honored recipes and the freshest locally sourced ingredients. We believe that great baking is an art — one that brings people together.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              From our warm kitchen to your table, we pour love into every creation. Whether it's a perfectly flaky croissant or a decadent cinnamon roll, each bite tells a story of dedication and craft.
            </p>
          </div>

          {/* Right - Stats */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { number: "50+", label: "Unique Recipes" },
              { number: "10K+", label: "Happy Customers" },
              { number: "100%", label: "Fresh Daily" },
              { number: "5★", label: "Avg. Rating" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-card rounded-2xl p-8 text-center border border-border"
              >
                <p className="font-display text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </p>
                <p className="font-body text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
