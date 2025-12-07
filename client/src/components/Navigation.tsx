import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when location changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const handleLogoClick = (e: React.MouseEvent) => {
    if (location === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleInquireClick = () => {
    if (location === "/book") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b border-transparent",
          scrolled ? "bg-black/80 backdrop-blur-md border-white/10 py-4" : "bg-transparent py-6"
        )}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/">
            <a 
              className="text-2xl font-serif font-bold tracking-tighter text-white hover:opacity-90 transition-opacity z-50 relative"
              onClick={handleLogoClick}
            >
              A&T<span className="text-white/60"> SOLUTIONS</span>
            </a>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="/#solutions" className={cn("text-sm font-medium transition-colors hover:text-white", location === "/" && window.location.hash === "#solutions" ? "text-white" : "text-white/60")}>
              Solutions
            </a>
            <a href="/#case-studies" className={cn("text-sm font-medium transition-colors hover:text-white", location === "/" && window.location.hash === "#case-studies" ? "text-white" : "text-white/60")}>
              Case Studies
            </a>
            <a href="/#methodology" className={cn("text-sm font-medium transition-colors hover:text-white", location === "/" && window.location.hash === "#methodology" ? "text-white" : "text-white/60")}>
              Our Process
            </a>
            <a href="/#team" className={cn("text-sm font-medium transition-colors hover:text-white", location === "/" && window.location.hash === "#team" ? "text-white" : "text-white/60")}>
              Leadership
            </a>
            <a href="/#faq" className={cn("text-sm font-medium transition-colors hover:text-white", location === "/" && window.location.hash === "#faq" ? "text-white" : "text-white/60")}>
              Common Inquiries
            </a>
            <Link href="/book">
              <Button 
                variant="outline" 
                className="border-white/20 bg-transparent text-white hover:bg-white hover:text-black transition-all duration-300 font-sans tracking-wide shimmer-btn"
                onClick={handleInquireClick}
              >
                Inquire
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white p-2 z-50 relative focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center space-y-8 w-full px-8">
              <a href="/#solutions" className="text-2xl font-serif font-medium transition-colors text-white/60 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
                Solutions
              </a>
              <a href="/#case-studies" className="text-2xl font-serif font-medium transition-colors text-white/60 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
                Case Studies
              </a>
              <a href="/#methodology" className="text-2xl font-serif font-medium transition-colors text-white/60 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
                Our Process
              </a>
              <a href="/#team" className="text-2xl font-serif font-medium transition-colors text-white/60 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
                Leadership
              </a>
              <a href="/#faq" className="text-2xl font-serif font-medium transition-colors text-white/60 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
                Common Inquiries
              </a>
              <div className="w-16 h-[1px] bg-white/10 my-4"></div>
              <Link href="/book">
                <Button 
                  size="lg" 
                  className="w-full max-w-xs bg-white text-black hover:bg-gray-200 text-lg h-14 shimmer-btn" 
                  onClick={handleInquireClick}
                >
                  Start Inquiry
                </Button>
              </Link>
              
              <div className="absolute bottom-12 text-white/30 text-xs font-mono uppercase tracking-widest">
                A&T Solutions © 2025
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
