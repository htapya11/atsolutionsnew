import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

export function Articles() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      <div className="flex-grow flex items-center justify-center relative overflow-hidden pt-40 pb-20">
        {/* Background ambiance */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl opacity-50 animate-pulse"></div>
          <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-blue-900/10 rounded-full blur-3xl opacity-50"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-xs font-mono uppercase tracking-widest text-white/60 mb-12 backdrop-blur-sm">
              Insights & Intelligence
            </span>
            
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-10">
              Coming Soon
            </h1>
            
            <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
              Our first articles exploring the future of AI, automation, and enterprise architecture are on the way.
            </p>

            <div className="w-16 h-[1px] bg-white/20 mx-auto mt-16"></div>
          </motion.div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
