import { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  return (
    <section className="py-24 bg-primary/10">
      <div className="container mx-auto px-4 text-center max-w-2xl">
        <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">
          Stay Fresh
        </p>
        <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4">
          Join Our Newsletter
        </h2>
        <p className="font-body text-muted-foreground mb-10">
          Get updates on new arrivals, seasonal specials, and exclusive offers delivered straight to your inbox.
        </p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="flex-1 px-5 py-3 rounded-full bg-background border border-border text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          <button
            type="submit"
            className="px-8 py-3 bg-primary text-primary-foreground font-body text-sm tracking-wide rounded-full hover:opacity-90 transition-opacity"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
