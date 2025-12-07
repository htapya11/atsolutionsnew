import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

export function Privacy() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      <div className="flex-grow pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">Privacy Policy</h1>
            <p className="text-white/60 mb-12 font-mono text-sm uppercase tracking-widest">Last Updated: November 2025</p>

            <div className="space-y-12 text-white/80 font-light leading-relaxed">
              <section>
                <h2 className="text-2xl font-serif text-white mb-4">1. Introduction</h2>
                <p>
                  A&T AI Solutions LLC ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif text-white mb-4">2. Information We Collect</h2>
                <p className="mb-4">We collect information that you provide directly to us, including:</p>
                <ul className="list-disc pl-6 space-y-2 text-white/60">
                  <li>Contact information (name, email address, phone number)</li>
                  <li>Company information and business details</li>
                  <li>Communications with our team</li>
                  <li>Usage data and analytics from our services</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif text-white mb-4">3. How We Use Your Information</h2>
                <p className="mb-4">We use the information we collect to:</p>
                <ul className="list-disc pl-6 space-y-2 text-white/60">
                  <li>Provide, maintain, and improve our services</li>
                  <li>Communicate with you about our services</li>
                  <li>Respond to your inquiries and support requests</li>
                  <li>Send you technical notices and updates</li>
                  <li>Analyze usage patterns and optimize our services</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif text-white mb-4">4. Data Security</h2>
                <p>
                  We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif text-white mb-4">5. Data Retention</h2>
                <p>
                  We retain your information for as long as necessary to provide our services and fulfill the purposes outlined in this policy, unless a longer retention period is required by law.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif text-white mb-4">6. Your Rights</h2>
                <p className="mb-4">You have the right to:</p>
                <ul className="list-disc pl-6 space-y-2 text-white/60">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate information</li>
                  <li>Request deletion of your information</li>
                  <li>Object to processing of your information</li>
                  <li>Request data portability</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif text-white mb-4">7. Contact Us</h2>
                <p className="mb-4">If you have questions about this Privacy Policy, please contact us at:</p>
                <p className="text-white">
                  <a href="mailto:saif@atsolutionsai.com" className="hover:text-blue-400 transition-colors">saif@atsolutionsai.com</a> or <a href="mailto:huzefa@atsolutionsai.com" className="hover:text-blue-400 transition-colors">huzefa@atsolutionsai.com</a>
                </p>
              </section>
              
              <div className="border-t border-white/10 pt-8 mt-12 text-sm text-white/40 font-mono">
                <p>© 2025 A&T AI Solutions LLC. All rights reserved.</p>
                <p>Incorporated in New Jersey, 2025</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
