import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Construction } from "lucide-react";

const WipPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 px-4">
        <Construction size={48} className="text-primary" />
        <h1 className="font-display text-3xl md:text-4xl font-semibold text-foreground text-center">
          Still in WIP
        </h1>
        <p className="font-body text-muted-foreground text-center max-w-md">
          This page is currently being baked! Check back soon for something delicious.
        </p>
        <Link
          to="/"
          className="mt-4 inline-block px-6 py-3 bg-primary text-primary-foreground font-body text-sm rounded-full hover:opacity-90 transition-opacity"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default WipPage;
