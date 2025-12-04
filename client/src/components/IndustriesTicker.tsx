import { motion } from "framer-motion";
import { Briefcase, Building2, Scale, Stethoscope, Truck, ShoppingBag, Calculator, Zap, Droplet, Thermometer, Hammer } from "lucide-react";

const industries = [
  { name: "Legal", icon: Scale },
  { name: "Healthcare", icon: Stethoscope },
  { name: "Accounting", icon: Calculator },
  { name: "Real Estate", icon: Building2 },
  { name: "Logistics", icon: Truck },
  { name: "Plumbing", icon: Droplet },
  { name: "HVAC", icon: Thermometer },
  { name: "Electrical", icon: Zap },
  { name: "General Contracting", icon: Hammer },
  { name: "E-Commerce", icon: ShoppingBag },
];

export function IndustriesTicker() {
  return (
    <section className="py-12 border-y border-white/5 bg-black/30 backdrop-blur-sm relative overflow-hidden">
      <div className="flex overflow-hidden">
        <motion.div
          className="flex gap-16 items-center min-w-full pr-16"
          animate={{ x: ["0%", "-100%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        >
          {[...industries, ...industries, ...industries].map((industry, i) => (
            <div key={i} className="flex items-center gap-3 text-white/60 whitespace-nowrap hover:text-white/80 transition-colors cursor-default group">
              <industry.icon className="w-5 h-5 stroke-[1.5]" />
              <span className="text-sm font-mono uppercase tracking-widest">{industry.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
      
      {/* Fade gradients on edges */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>
    </section>
  );
}
