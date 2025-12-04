import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Lock, Bell, ArrowRight } from "lucide-react";

const upcomingArticles = [
  {
    category: "Strategic Vision",
    title: "The Algorithmic Enterprise: Beyond Efficiency",
    date: "Coming Jan 2026"
  },
  {
    category: "Technical Deep Dive",
    title: "Sovereign AI: The Case for Private Models",
    date: "Coming Feb 2026"
  },
  {
    category: "Intelligence",
    title: "The Data Stream as a Strategic Asset",
    date: "Coming March 2026"
  }
];

export function Articles() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      <div className="flex-grow flex flex-col items-center relative overflow-hidden pt-32 pb-20">
        {/* Background ambiance */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-900/10 rounded-full blur-[120px] opacity-30 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          
          {/* Hero Section */}
          <div className="max-w-3xl mx-auto text-center mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-white/5 border border-white/10 text-xs font-mono uppercase tracking-widest text-white/60 mb-10 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                Insights & Intelligence
              </div>
              
              <h1 className="text-5xl md:text-7xl font-serif text-white mb-8 tracking-tight">
                The Future, <br />
                <span className="text-white/40 italic">Decoded.</span>
              </h1>
              
              <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed mb-12">
                We are curating a series of deep dives into AI architecture, autonomous agents, and the new economic operating system.
              </p>

              {/* Newsletter Signup */}
              <div className="max-w-md mx-auto bg-white/5 border border-white/10 p-1 pl-1 pr-1 rounded-full flex items-center backdrop-blur-md">
                <div className="pl-4 text-white/40">
                  <Bell size={18} />
                </div>
                <Input 
                  type="email" 
                  placeholder="Notify me when published..." 
                  className="border-none bg-transparent text-white focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-white/30 h-12"
                />
                <Button className="rounded-full bg-white text-black hover:bg-gray-200 px-6 h-10 text-sm font-medium">
                  Subscribe
                </Button>
              </div>
              <p className="text-white/20 text-xs mt-4 font-mono">No spam. Only signal.</p>
            </motion.div>
          </div>

          {/* Preview Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {upcomingArticles.map((article, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
                className="group relative h-80 rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden backdrop-blur-sm"
              >
                {/* Lock Overlay */}
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/20 backdrop-blur-[2px] transition-all duration-500 group-hover:backdrop-blur-none group-hover:bg-black/40">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
                    <Lock size={20} className="text-white/60" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-widest text-white/40 group-hover:text-white/80 transition-colors">
                    {article.date}
                  </span>
                </div>

                {/* Content (Blurred) */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between opacity-50 grayscale group-hover:grayscale-0 transition-all duration-700">
                  <div className="w-full h-40 bg-gradient-to-br from-white/10 to-transparent rounded-lg mb-6 border border-white/5"></div>
                  
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-blue-400/60 block mb-2">
                      {article.category}
                    </span>
                    <h3 className="text-xl font-serif text-white/80 leading-snug">
                      {article.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
