import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { ShieldCheck, Lock, FileCheck, Database } from "lucide-react";

export function Security() {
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
            <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">Security & Data Processing</h1>
            <p className="text-white/60 mb-12 font-mono text-sm uppercase tracking-widest">Last Updated: November 2025</p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
              {[
                { icon: ShieldCheck, title: "Enterprise Security", desc: "Bank-level encryption and security protocols to protect your data" },
                { icon: Lock, title: "Data Encryption", desc: "End-to-end encryption for data in transit and at rest" },
                { icon: FileCheck, title: "Compliance", desc: "GDPR, CCPA, and SOC 2 compliant data handling" },
                { icon: Database, title: "Data Ownership", desc: "You retain full ownership and control of your data" }
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <item.icon className="w-8 h-8 text-white/80 mb-4" />
                  <h3 className="text-lg font-serif text-white mb-2">{item.title}</h3>
                  <p className="text-white/60 text-sm font-light">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="space-y-12 text-white/80 font-light leading-relaxed">
              <section>
                <h2 className="text-2xl font-serif text-white mb-4">Data Processing Agreement</h2>
                <p>
                  This Data Processing Agreement ("DPA") forms part of the service agreement between A&T AI Solutions LLC ("Processor") and the client ("Controller") for the provision of AI automation services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif text-white mb-4">1. Data Processing</h2>
                <p className="mb-4">We process data solely for the purpose of providing our services and in accordance with your instructions. We implement appropriate technical and organizational measures including:</p>
                <ul className="list-disc pl-6 space-y-2 text-white/60">
                  <li>Encryption of data in transit (TLS 1.3) and at rest (AES-256)</li>
                  <li>Regular security audits and penetration testing</li>
                  <li>Access controls and authentication mechanisms</li>
                  <li>Secure data centers with 24/7 monitoring</li>
                  <li>Regular backups and disaster recovery procedures</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif text-white mb-4">2. Data Subject Rights</h2>
                <p>
                  We assist you in responding to data subject requests, including access, rectification, erasure, and data portability requests, in accordance with applicable data protection laws.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif text-white mb-4">3. Subprocessors</h2>
                <p className="mb-4">We may engage third-party subprocessors to assist in providing our services. Current subprocessors include:</p>
                <ul className="list-disc pl-6 space-y-2 text-white/60">
                  <li>Cloud infrastructure providers (AWS, Google Cloud)</li>
                  <li>AI model providers (OpenAI, Anthropic)</li>
                  <li>Analytics and monitoring services</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-serif text-white mb-4">4. Data Breach Notification</h2>
                <p>
                  In the event of a data breach, we will notify you without undue delay and no later than 72 hours after becoming aware of the breach, providing all relevant information to assess the impact.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif text-white mb-4">5. Data Deletion</h2>
                <p>
                  Upon termination of services or upon your request, we will delete or return all personal data in our possession within 30 days, unless retention is required by law.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif text-white mb-4">6. Audit Rights</h2>
                <p>
                  You have the right to audit our compliance with this DPA. We provide annual SOC 2 reports and will cooperate with reasonable audit requests.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-serif text-white mb-4">Contact for Security Matters</h2>
                <p className="mb-4">For security-related inquiries or to report a security concern, please contact:</p>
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
