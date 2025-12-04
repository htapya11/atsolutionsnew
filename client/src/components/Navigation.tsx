import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b border-transparent",
        scrolled ? "bg-black/80 backdrop-blur-md border-white/10 py-4" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/">
          <a className="text-2xl font-serif font-bold tracking-tighter text-white hover:opacity-90 transition-opacity">
            A&T<span className="text-white/40"> SOLUTIONS</span>
          </a>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          <Link href="/">
            <a className={cn("text-sm font-medium transition-colors hover:text-white", location === "/" ? "text-white" : "text-white/60")}>
              Concierge
            </a>
          </Link>
          <Link href="/solutions">
            <a className={cn("text-sm font-medium transition-colors hover:text-white", location === "/solutions" ? "text-white" : "text-white/60")}>
              Solutions
            </a>
          </Link>
          <Link href="/book">
            <Button variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white hover:text-black transition-all duration-300 font-sans tracking-wide shimmer-btn">
              Inquire
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
