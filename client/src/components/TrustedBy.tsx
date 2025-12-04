import { motion } from "framer-motion";
import { Building2, Globe, Landmark, Network, ShieldCheck } from "lucide-react";

const companies = [
  { name: "NexCorp", icon: Building2 },
  { name: "GlobalStream", icon: Globe },
  { name: "Apex Finance", icon: Landmark },
  { name: "Synapse", icon: Network },
  { name: "SecureFlow", icon: ShieldCheck },
];

export function TrustedBy() {
  return (
    <section className="py-10 border-b border-white/5 bg-black/20 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center text-xs font-mono uppercase tracking-[0.3em] text-white/30 mb-8"
        >
          Trusted by Industry Leaders
        </motion.p>
        
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 grayscale opacity-50">
          {companies.map((company, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, opacity: 1 }}
              className="flex items-center gap-3 group cursor-default transition-all duration-300 hover:opacity-100 hover:grayscale-0"
            >
              <company.icon className="w-6 h-6 text-white/40 group-hover:text-white transition-colors" strokeWidth={1.5} />
              <span className="text-lg font-serif font-medium text-white/40 group-hover:text-white transition-colors">
                {company.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
