import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";

export function PrivacyPolicy() {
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
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-8">Privacy Policy</h1>
          <p className="text-white/60 mb-8">Last Updated: December 2025</p>
          
          <div className="space-y-8 text-white/80 font-light leading-relaxed">
            <section>
              <h2 className="text-2xl font-serif text-white mb-4">1. Introduction</h2>
              <p>A&T AI Solutions LLC ("we," "our," or "us") respects your privacy and is committed to protecting it through our compliance with this policy. This policy describes the types of information we may collect from you or that you may provide when you visit our website or use our services.</p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-white mb-4">2. Information We Collect</h2>
              <p>We collect information directly from you when you provide it to us, such as when you fill out a form, request a consultation, or subscribe to our newsletter. This may include your name, email address, company name, and any other information you choose to provide.</p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-white mb-4">3. How We Use Your Information</h2>
              <p>We use your information to provide, maintain, and improve our services, to communicate with you, and to comply with legal obligations. We do not sell your personal data to third parties.</p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-white mb-4">4. Data Security</h2>
              <p>We have implemented measures designed to secure your personal information from accidental loss and from unauthorized access, use, alteration, and disclosure. However, the transmission of information via the internet is not completely secure.</p>
            </section>

            <section>
              <h2 className="text-2xl font-serif text-white mb-4">5. Contact Us</h2>
              <p>To ask questions or comment about this privacy policy and our privacy practices, contact us at: saif@atsolutionsai.com.</p>
            </section>
          </div>
        </motion.div>
      </div>
      
      <Footer />
    </div>
  );
}
