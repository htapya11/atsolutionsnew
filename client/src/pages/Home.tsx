import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { IndustriesTicker } from "@/components/IndustriesTicker";
import { Services } from "@/components/Services";
import { CaseStudies } from "@/components/CaseStudies";
import { Methodology } from "@/components/Methodology";
import { Team } from "@/components/Team";
import { ThoughtLeadership } from "@/components/ThoughtLeadership";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <IndustriesTicker />
      <Services />
      <CaseStudies />
      <Methodology />
      <Team />
      <ThoughtLeadership />
      <FAQ />
      
      <section className="py-32 bg-black/50 border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-8">Ready to elevate your operations?</h2>
          <p className="text-white/60 max-w-2xl mx-auto mb-12 text-lg font-light">
            The future belongs to those who automate the predictable so they can focus on the exceptional.
          </p>
          <Link href="/book">
            <div className="inline-flex items-center space-x-2 text-white border-b border-white pb-1 cursor-pointer hover:text-white/70 hover:border-white/70 transition-all group">
              <span className="text-xl">Schedule a Consultation</span>
              <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}
