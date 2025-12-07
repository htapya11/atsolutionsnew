import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

export function TermsOfService() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      <div className="flex-grow container mx-auto px-6 pt-32 pb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-8">Terms of Service</h1>
          <p className="text-white/60 mb-8">Last Updated: December 2026</p>
          
          <div className="space-y-8 text-white/80 font-light leading-relaxed">
            <section>
              <h2 className="text-2xl font-serif text-white mb-4">1. Acceptance of Terms</h2>
              <p>By accessing or using the website and services of A&T AI Solutions LLC ("we," "our," or "us"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-white mb-4">2. Services</h2>
              <p>We provide AI consultancy and automation solutions. The specific services and deliverables will be outlined in a separate agreement or statement of work for each client engagement.</p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-white mb-4">3. Intellectual Property</h2>
              <p>The content, features, and functionality of our website and services are owned by us and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.</p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-white mb-4">4. Limitation of Liability</h2>
              <p>In no event shall A&T AI Solutions LLC, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.</p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-white mb-4">5. Governing Law</h2>
              <p>These Terms shall be governed and construed in accordance with the laws of the State of New Jersey, without regard to its conflict of law provisions.</p>
            </section>
            
            <section>
              <h2 className="text-2xl font-serif text-white mb-4">6. Changes to Terms</h2>
              <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.</p>
            </section>
          </div>
        </motion.div>
      </div>
      
      <Footer />
    </div>
  );
}
