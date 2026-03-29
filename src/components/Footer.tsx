import { Link } from "react-router-dom";
import logo from "@/assets/whiffle-logo.png";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <img src={logo} alt="Whiffle Bakery" className="h-16 w-auto mb-4" loading="lazy" />
            <p className="font-body text-sm text-muted-foreground max-w-sm leading-relaxed">
              Handcrafted pastries and artisan breads baked fresh daily with love and the finest ingredients.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "Shop", to: "/shop" },
                { label: "About Us", to: "/about" },
                { label: "Contact", to: "/contact" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="font-body text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-semibold text-foreground mb-4">Visit Us</h4>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              123 Bakery Lane<br />
              Sweet Town, ST 12345<br />
              <span className="text-primary">hello@whiffle.com</span>
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="font-body text-xs text-muted-foreground">
            © {new Date().getFullYear()} Whiffle Bakery. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
