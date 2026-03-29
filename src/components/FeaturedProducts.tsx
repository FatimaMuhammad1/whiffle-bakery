import { Link } from "react-router-dom";
import croissant from "@/assets/product-croissant.jpg";
import sourdough from "@/assets/product-sourdough.jpg";
import macarons from "@/assets/product-macarons.jpg";
import cinnamonrolls from "@/assets/product-cinnamonrolls.jpg";

const products = [
  { name: "Butter Croissant", price: "$4.50", image: croissant, tag: "Bestseller" },
  { name: "Sourdough Loaf", price: "$8.00", image: sourdough, tag: "Fresh Daily" },
  { name: "French Macarons", price: "$12.00", image: macarons, tag: "Box of 6" },
  { name: "Cinnamon Rolls", price: "$6.50", image: cinnamonrolls, tag: "Popular" },
];

const FeaturedProducts = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">
            From Our Oven
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold text-foreground">
            Featured Treats
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <Link
              to="/shop"
              key={product.name}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl mb-4 bg-card">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  width={640}
                  height={640}
                  className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-background/90 backdrop-blur-sm text-foreground font-body text-xs tracking-wide px-3 py-1 rounded-full">
                  {product.tag}
                </span>
              </div>
              <h3 className="font-display text-lg text-foreground group-hover:text-primary transition-colors">
                {product.name}
              </h3>
              <p className="font-body text-muted-foreground text-sm mt-1">
                {product.price}
              </p>
            </Link>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            to="/shop"
            className="inline-block px-8 py-4 border border-primary text-primary font-body text-sm tracking-wide rounded-full hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
