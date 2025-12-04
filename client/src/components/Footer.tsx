import { Link } from "wouter";
import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 pt-32 pb-12 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-white/5 blur-[120px]" />
        <div className="absolute bottom-[10%] left-[10%] w-[40%] h-[40%] rounded-full bg-white/5 blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col gap-20">
          
          {/* Main CTA Section */}
          <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-20 border-b border-white/10 pb-20">
            <div className="max-w-2xl">
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[0.9] tracking-tight mb-8">
                Let's architect <br/>
                <span className="text-white/40 italic">the future.</span>
              </h2>
            </div>
            
            <div className="flex flex-col gap-8 min-w-[240px]">
              <Link href="/book">
                <button className="group relative px-8 py-4 bg-white text-black text-lg font-medium overflow-hidden transition-all hover:bg-gray-200">
                  <span className="relative z-10 flex items-center gap-2">
                    Start a Project
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </button>
              </Link>
              
              <div className="flex flex-col gap-1 text-white/60">
                <span className="text-xs font-mono uppercase tracking-widest text-white/30 mb-2">Contact</span>
                <a href="mailto:saif@atsolutionsai.com" className="hover:text-white transition-colors text-lg">saif@atsolutionsai.com</a>
                <span className="text-lg">New Brunswick, NJ</span>
              </div>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <div className="flex flex-col gap-6">
              <span className="text-xs font-mono uppercase tracking-widest text-white/30">Explore</span>
              <ul className="flex flex-col gap-3">
                <li><Link href="/"><a className="text-white/60 hover:text-white transition-colors">Concierge</a></Link></li>
                <li><Link href="/solutions"><a className="text-white/60 hover:text-white transition-colors">Solutions</a></Link></li>
                <li><Link href="/book"><a className="text-white/60 hover:text-white transition-colors">Inquire</a></Link></li>
              </ul>
            </div>

            <div className="flex flex-col gap-6">
              <span className="text-xs font-mono uppercase tracking-widest text-white/30">Socials</span>
              <ul className="flex flex-col gap-3">
                <li><a href="#" className="text-white/60 hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="#" className="text-white/60 hover:text-white transition-colors">Twitter / X</a></li>
                <li><a href="#" className="text-white/60 hover:text-white transition-colors">Instagram</a></li>
              </ul>
            </div>
            
            <div className="col-span-2 md:col-span-2 flex flex-col justify-end">
               <p className="text-white/40 font-light leading-relaxed max-w-md">
                  Redefining the intersection of artificial intelligence and human enterprise. 
                  We build the systems that power tomorrow's industry leaders.
               </p>
            </div>
          </div>

          {/* Massive Brand Footer */}
          <div className="pt-12 md:pt-24 border-t border-white/5">
            <h1 className="text-[12vw] leading-none font-serif font-bold text-white/10 text-center select-none pointer-events-none tracking-tighter mix-blend-overlay">
              A&T SOLUTIONS
            </h1>
            
            <div className="flex flex-col md:flex-row justify-between items-center mt-8 text-white/20 text-xs font-mono uppercase tracking-widest">
              <p>&copy; 2025 A&T Solutions</p>
              <div className="flex gap-8 mt-4 md:mt-0">
                <a href="#" className="hover:text-white/40 transition-colors">Privacy</a>
                <a href="#" className="hover:text-white/40 transition-colors">Terms</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
