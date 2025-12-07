import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { ShieldCheck, Lock, FileCheck, Database, Server, Key, Eye, AlertTriangle, Trash2, FileText } from "lucide-react";

export function Security() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-white/20">
      <Navigation />
      
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-20%] w-[900px] h-[900px] bg-emerald-900/5 rounded-full blur-[150px] opacity-30"></div>
        <div className="absolute bottom-[-10%] left-[-20%] w-[700px] h-[700px] bg-blue-900/5 rounded-full blur-[120px] opacity-20"></div>
      </div>
      
      <div className="flex-grow pt-32 pb-20 px-6 relative z-10">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Header */}
            <div className="mb-20 text-center">
              <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-xs font-mono uppercase tracking-widest text-white/60 mb-6 backdrop-blur-sm">
                Compliance & Trust
              </span>
              <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">Security & Data Processing</h1>
              <p className="text-white/40 font-mono text-xs uppercase tracking-widest">
                Last Updated: November 2025
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24">
              {[
                { icon: ShieldCheck, title: "Enterprise Security", desc: "Bank-level encryption and security protocols to protect your data." },
                { icon: Lock, title: "Data Encryption", desc: "End-to-end encryption for data in transit (TLS 1.3) and at rest (AES-256)." },
                { icon: FileCheck, title: "Compliance", desc: "GDPR, CCPA, and SOC 2 compliant data handling architecture." },
                { icon: Database, title: "Data Ownership", desc: "You retain full ownership and control of your data at all times." }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="p-8 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/[0.07] transition-colors group"
                >
                  <item.icon className="w-8 h-8 text-white/60 mb-6 group-hover:text-white transition-colors" strokeWidth={1.5} />
                  <h3 className="text-xl font-serif text-white mb-3">{item.title}</h3>
                  <p className="text-white/60 text-sm font-light leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* DPA Section */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur opacity-20"></div>
              <div className="relative bg-black/40 border border-white/10 rounded-2xl p-8 md:p-12 backdrop-blur-md">
                
                <div className="mb-12 border-b border-white/10 pb-8">
                  <h2 className="text-3xl font-serif text-white mb-4">Data Processing Agreement</h2>
                  <p className="text-white/60 font-light text-lg">
                    This Data Processing Agreement ("DPA") forms part of the service agreement between A&T AI Solutions LLC ("Processor") and the client ("Controller") for the provision of AI automation services.
                  </p>
                </div>

                <div className="space-y-16">
                  {/* Section 1 */}
                  <section>
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                        <Server size={18} className="text-white/70" />
                      </div>
                      <div>
                        <h3 className="text-xl font-serif text-white mb-2">1. Data Processing Protocols</h3>
                        <p className="text-white/60 font-light mb-6">
                          We process data solely for the purpose of providing our services and in accordance with your instructions. We implement appropriate technical and organizational measures including:
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {[
                            "Encryption of data in transit (TLS 1.3)",
                            "Encryption at rest (AES-256)",
                            "Regular security audits & penetration testing",
                            "Strict access controls & authentication",
                            "Secure data centers with 24/7 monitoring",
                            "Automated backups & disaster recovery"
                          ].map((feat, j) => (
                            <div key={j} className="flex items-center gap-2 text-sm text-white/50 font-mono">
                              <span className="w-1 h-1 bg-emerald-500 rounded-full"></span>
                              {feat}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Section 2 */}
                  <section>
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                        <Eye size={18} className="text-white/70" />
                      </div>
                      <div>
                        <h3 className="text-xl font-serif text-white mb-2">2. Data Subject Rights</h3>
                        <p className="text-white/60 font-light">
                          We assist you in responding to data subject requests, including access, rectification, erasure, and data portability requests, in strict accordance with applicable data protection laws.
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* Section 3 */}
                  <section>
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                        <Server size={18} className="text-white/70" />
                      </div>
                      <div>
                        <h3 className="text-xl font-serif text-white mb-2">3. Subprocessors</h3>
                        <p className="text-white/60 font-light mb-4">
                          We engage select third-party subprocessors to assist in providing our services. Current authorized subprocessors include:
                        </p>
                        <ul className="space-y-2">
                          <li className="flex items-center justify-between p-3 bg-white/5 rounded border border-white/5">
                            <span className="text-white/80 text-sm">Cloud Infrastructure</span>
                            <span className="text-white/40 text-xs font-mono">AWS, Google Cloud</span>
                          </li>
                          <li className="flex items-center justify-between p-3 bg-white/5 rounded border border-white/5">
                            <span className="text-white/80 text-sm">AI Model Providers</span>
                            <span className="text-white/40 text-xs font-mono">OpenAI, Anthropic</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </section>

                  {/* Section 4 */}
                  <section>
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                        <AlertTriangle size={18} className="text-white/70" />
                      </div>
                      <div>
                        <h3 className="text-xl font-serif text-white mb-2">4. Breach Notification</h3>
                        <p className="text-white/60 font-light">
                          In the event of a data breach, we will notify you without undue delay and no later than 72 hours after becoming aware of the breach, providing all relevant information to assess the impact.
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* Section 5 & 6 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <section>
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                          <Trash2 size={18} className="text-white/70" />
                        </div>
                        <div>
                          <h3 className="text-xl font-serif text-white mb-2">5. Data Deletion</h3>
                          <p className="text-white/60 font-light text-sm leading-relaxed">
                            Upon termination of services or upon your request, we will delete or return all personal data in our possession within 30 days, unless retention is required by law.
                          </p>
                        </div>
                      </div>
                    </section>

                    <section>
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                          <FileText size={18} className="text-white/70" />
                        </div>
                        <div>
                          <h3 className="text-xl font-serif text-white mb-2">6. Audit Rights</h3>
                          <p className="text-white/60 font-light text-sm leading-relaxed">
                            You have the right to audit our compliance with this DPA. We provide annual SOC 2 reports and will cooperate with reasonable audit requests.
                          </p>
                        </div>
                      </div>
                    </section>
                  </div>

                </div>
              </div>
            </div>

            {/* Contact Footer */}
            <div className="mt-16 text-center border-t border-white/10 pt-12">
              <h3 className="text-lg font-serif text-white mb-4">Security Contact</h3>
              <p className="text-white/60 mb-6 font-light">
                For security-related inquiries or to report a concern, please contact our dedicated security team.
              </p>
              <div className="flex justify-center gap-6 text-sm">
                <a href="mailto:saif@atsolutionsai.com" className="text-white border-b border-white/20 hover:border-white pb-1 transition-all">saif@atsolutionsai.com</a>
                <span className="text-white/20">|</span>
                <a href="mailto:huzefa@atsolutionsai.com" className="text-white border-b border-white/20 hover:border-white pb-1 transition-all">huzefa@atsolutionsai.com</a>
              </div>
              
              <div className="mt-12 text-white/20 text-xs font-mono uppercase tracking-widest">
                © 2025 A&T AI Solutions LLC • Incorporated in New Jersey
              </div>
            </div>

          </motion.div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
