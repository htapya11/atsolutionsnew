import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroBg from "@assets/generated_images/Dark_elegant_digital_silk_waves_background_ddedb332.png";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Abstract AI Background"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-6 mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-xs font-mono uppercase tracking-widest text-white/70 mb-6 backdrop-blur-sm">
            Boutique AI Consultancy
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium tracking-tight text-white mb-6 text-balance"
        >
          Elevation through <br />
          <motion.span 
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 1 }}
            className="text-white/50 italic inline-block"
          >
            Artificial Intelligence
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 mb-10 font-light leading-relaxed"
        >
          We craft bespoke AI workflows that automate the mundane and amplify the extraordinary. 
          Tailored solutions for growth focused enterprises.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/book">
            <Button size="lg" className="min-w-[180px] bg-white text-black hover:bg-gray-200 transition-colors rounded-none text-base h-12 shimmer-btn">
              Schedule Consultation
            </Button>
          </Link>
          <Link href="/#methodology">
            <Button size="lg" variant="outline" className="min-w-[180px] border-white/20 text-white hover:bg-white/10 transition-colors rounded-none text-base h-12 bg-transparent">
              Explore Methodology
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
