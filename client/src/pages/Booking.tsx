import { Navigation } from "@/components/Navigation";
import { BookingForm } from "@/components/BookingForm";
import { Footer } from "@/components/Footer";

import { motion } from "framer-motion";

export function Booking() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      <div className="flex-grow pt-32 pb-20 container mx-auto px-6 flex items-center justify-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 text-white flex flex-col justify-center"
          >
            <h1 className="text-5xl md:text-6xl font-serif mb-6">Let's build something <span className="italic text-white/50">extraordinary</span>.</h1>
            <p className="text-white/60 text-lg font-light mb-12 max-w-md">
              Whether you need to automate a single workflow or architect a complete AI strategy, we are your partners in digital transformation.
            </p>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-mono uppercase tracking-widest text-white/60 mb-2">Office</h3>
                <p className="text-xl">49 Kingston Run, North Brunswick, NJ, USA</p>
              </div>
              <div>
                <h3 className="text-sm font-mono uppercase tracking-widest text-white/60 mb-2">Contact</h3>
                <div className="flex flex-col gap-1">
                  <p className="text-xl">hello@atsolutionsai.com</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <BookingForm />
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
