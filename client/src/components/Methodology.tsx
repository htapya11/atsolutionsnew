import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery & Audit",
    description: "We map your existing operational landscape, identifying friction points and high-leverage opportunities for automation."
  },
  {
    number: "02",
    title: "Architecture",
    description: "Our engineers design a bespoke AI infrastructure that integrates seamlessly with your current stack, ensuring data security and scalability."
  },
  {
    number: "03",
    title: "Deployment",
    description: "We implement the solution in phases, ensuring zero disruption to your daily operations while training your team on the new capabilities."
  },
  {
    number: "04",
    title: "Optimization",
    description: "AI is not static. We continuously monitor performance and refine the models to adapt to your evolving business needs."
  }
];

export function Methodology() {
  return (
    <section className="py-32 bg-background border-t border-white/5 relative">
      <div className="container mx-auto px-6">
        <div className="mb-20 text-center md:text-left">
          <span className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4 block">Our Process</span>
          <h2 className="text-4xl md:text-5xl font-serif text-white">The Aether Methodology</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-8 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <div className="w-16 h-16 rounded-full bg-black border border-white/10 flex items-center justify-center mb-8 mx-auto md:mx-0 shadow-[0_0_15px_rgba(255,255,255,0.1)] group hover:border-white/30 transition-colors">
                <span className="text-white font-mono text-lg">{step.number}</span>
              </div>
              
              <div className="text-center md:text-left">
                <h3 className="text-xl font-medium text-white mb-4">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
