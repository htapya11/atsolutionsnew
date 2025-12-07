import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

export function Privacy() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-white/20">
      <Navigation />
      
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-blue-900/10 rounded-full blur-[120px] opacity-30"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[100px] opacity-20"></div>
      </div>

      <div className="flex-grow pt-32 pb-20 px-6 relative z-10">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Header */}
            <div className="mb-16 border-b border-white/10 pb-8">
              <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-xs font-mono uppercase tracking-widest text-white/60 mb-6 backdrop-blur-sm">
                Legal
              </span>
              <h1 className="text-5xl md:text-6xl font-serif text-white mb-6">Privacy Policy</h1>
              <p className="text-white/40 font-mono text-xs uppercase tracking-widest">
                Effective: November 2025
              </p>
            </div>

            {/* Content */}
            <div className="space-y-16 text-white/80 font-light leading-relaxed text-lg">
              
              <section className="relative">
                <div className="absolute -left-4 md:-left-12 top-2 w-1 h-12 bg-gradient-to-b from-blue-500/50 to-transparent"></div>
                <h2 className="text-2xl font-serif text-white mb-6 flex items-center gap-4">
                  <span className="text-white/20 font-mono text-sm">01</span>
                  Introduction
                </h2>
                <div className="bg-white/5 border border-white/10 p-8 rounded-xl backdrop-blur-sm">
                  <p>
                    A&T AI Solutions LLC ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our services. We treat data privacy as a fundamental pillar of our operational architecture.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-serif text-white mb-6 flex items-center gap-4">
                  <span className="text-white/20 font-mono text-sm">02</span>
                  Information We Collect
                </h2>
                <div className="bg-white/5 border border-white/10 p-8 rounded-xl backdrop-blur-sm">
                  <p className="mb-6">We collect information that you provide directly to us, categorized as follows:</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {["Contact information (name, email, phone)", "Company information & business metrics", "Direct communications & inquiries", "System usage data & analytics"].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-white/60 text-base">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50"></div>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-serif text-white mb-6 flex items-center gap-4">
                  <span className="text-white/20 font-mono text-sm">03</span>
                  Usage Protocols
                </h2>
                <div className="bg-white/5 border border-white/10 p-8 rounded-xl backdrop-blur-sm">
                  <p className="mb-6">We deploy your information strictly to:</p>
                  <ul className="space-y-3">
                    {[
                      "Provide, maintain, and improve our services",
                      "Communicate regarding service updates and metrics",
                      "Respond to inquiries and technical support requests",
                      "Send technical notices and security alerts",
                      "Analyze usage patterns to optimize agent performance"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-white/60">
                        <span className="text-white/20 font-mono text-xs mt-1">/</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-serif text-white mb-6 flex items-center gap-4">
                  <span className="text-white/20 font-mono text-sm">04</span>
                  Security Infrastructure
                </h2>
                <p className="mb-4">
                  We implement enterprise-grade technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
                </p>
                <div className="p-4 border-l-2 border-white/20 pl-6 bg-white/[0.02]">
                  <p className="text-white/50 italic text-sm">
                    Note: While we employ bank-level encryption, no method of transmission over the internet is theoretically 100% secure.
                  </p>
                </div>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <section>
                  <h2 className="text-2xl font-serif text-white mb-6 flex items-center gap-4">
                    <span className="text-white/20 font-mono text-sm">05</span>
                    Data Retention
                  </h2>
                  <p className="text-white/60 text-base">
                    We retain your information strictly for as long as necessary to provide our services and fulfill the purposes outlined in this policy, unless a longer retention period is mandated by law.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-serif text-white mb-6 flex items-center gap-4">
                    <span className="text-white/20 font-mono text-sm">06</span>
                    Your Rights
                  </h2>
                  <ul className="space-y-2 text-white/60 text-sm">
                    {["Access your personal information", "Correct inaccurate information", "Request deletion of your information", "Object to processing protocols", "Request data portability"].map((right, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-white/40 rounded-full"></div>
                        {right}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <section className="mt-16 pt-16 border-t border-white/10">
                <h2 className="text-2xl font-serif text-white mb-8">Contact Us</h2>
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-1 bg-white/5 p-6 rounded-lg border border-white/10 hover:border-white/20 transition-colors">
                    <span className="text-xs font-mono uppercase tracking-widest text-white/40 block mb-2">Inquiries</span>
                    <a href="mailto:saif@atsolutionsai.com" className="text-lg text-white hover:text-blue-400 transition-colors">saif@atsolutionsai.com</a>
                  </div>
                  <div className="flex-1 bg-white/5 p-6 rounded-lg border border-white/10 hover:border-white/20 transition-colors">
                     <span className="text-xs font-mono uppercase tracking-widest text-white/40 block mb-2">Support</span>
                    <a href="mailto:huzefa@atsolutionsai.com" className="text-lg text-white hover:text-blue-400 transition-colors">huzefa@atsolutionsai.com</a>
                  </div>
                </div>
              </section>
              
              <div className="text-center pt-20 pb-10">
                <p className="text-white/20 text-xs font-mono uppercase tracking-widest">
                  © 2025 A&T AI Solutions LLC • Incorporated in New Jersey
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
