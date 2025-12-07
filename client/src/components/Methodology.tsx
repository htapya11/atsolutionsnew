import { motion } from "framer-motion";
import { Search, LayoutTemplate, Rocket, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    number: "01",
    title: "Discovery & Audit",
    description: "We map your existing operational landscape, identifying friction points and high leverage opportunities for automation.",
    icon: Search,
    color: "from-blue-500/20 to-cyan-500/20",
    border: "group-hover:border-cyan-500/50",
    text: "group-hover:text-cyan-400",
    glow: "shadow-[0_0_30px_-10px_rgba(6,182,212,0.3)]"
  },
  {
    number: "02",
    title: "Architecture",
    description: "Our engineers design a tailored AI infrastructure that integrates seamlessly with your current stack, ensuring data security and scalability.",
    icon: LayoutTemplate,
    color: "from-indigo-500/20 to-purple-500/20",
    border: "group-hover:border-purple-500/50",
    text: "group-hover:text-purple-400",
    glow: "shadow-[0_0_30px_-10px_rgba(168,85,247,0.3)]"
  },
  {
    number: "03",
    title: "Deployment",
    description: "We implement the solution in phases, ensuring zero disruption to your daily operations while training your team on the new capabilities.",
    icon: Rocket,
    color: "from-purple-500/20 to-pink-500/20",
    border: "group-hover:border-pink-500/50",
    text: "group-hover:text-pink-400",
    glow: "shadow-[0_0_30px_-10px_rgba(236,72,153,0.3)]"
  },
  {
    number: "04",
    title: "Optimization",
    description: "AI is not static. We continuously monitor performance and refine the models to adapt to your evolving business needs.",
    icon: TrendingUp,
    color: "from-pink-500/20 to-orange-500/20",
    border: "group-hover:border-orange-500/50",
    text: "group-hover:text-orange-400",
    glow: "shadow-[0_0_30px_-10px_rgba(249,115,22,0.3)]"
  }
];

export function Methodology() {
  return (
    <section id="methodology" className="py-20 bg-background border-t border-white/5 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-96 bg-blue-900/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-24 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono uppercase tracking-widest text-white/60 mb-4 block"
          >
            Our Process
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif text-white mb-6"
          >
            The A&T Methodology
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 max-w-2xl mx-auto font-light text-lg"
          >
            A rigorous, four step framework designed to transform potential into performance.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative h-full"
            >
              <div className={cn(
                "h-full p-8 rounded-2xl bg-white/[0.02] backdrop-blur-sm border border-white/5 transition-all duration-500 hover:bg-white/[0.04]",
                step.border,
                "hover:-translate-y-2 hover:shadow-xl",
                step.glow
              )}>
                {/* Gradient Background on Hover (Now visible by default as requested) */}
                <div className={cn(
                  "absolute inset-0 rounded-2xl bg-gradient-to-br opacity-80 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
                  step.color
                )} />

                <div className="relative z-10 flex flex-col h-full items-center text-center md:items-start md:text-left">
                  <div className="flex w-full justify-between items-start mb-8">
                    <div className={cn(
                      "w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center transition-colors duration-500",
                      "group-hover:bg-black/40 group-hover:border-white/20"
                    )}>
                      <step.icon className={cn("w-5 h-5 text-white/60 transition-colors duration-500", step.text)} />
                    </div>
                    <span className="text-4xl font-serif font-bold text-white/10 group-hover:text-white/20 transition-colors duration-500">
                      {step.number}
                    </span>
                  </div>

                  <h3 className={cn(
                    "text-xl font-serif font-medium text-white mb-4 transition-colors duration-500",
                    step.text
                  )}>
                    {step.title}
                  </h3>
                  
                  <p className="text-white/60 text-sm leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
