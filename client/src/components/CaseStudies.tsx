import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, Clock, TrendingUp, Users, Activity } from "lucide-react";
import legalImg from "@assets/generated_images/abstract_legal_scale_concept.png";
import medicalImg from "@assets/generated_images/abstract_medical_data_flow.png";

const cases = [
  {
    title: "Physical Therapy Practice",
    subtitle: "Claims Processing Automation",
    industry: "Healthcare",
    problem: "A growing practice processing hundreds of claims monthly faced a 15% denial rate, translating to ~$34k in annual revenue leakage. Staff were bogged down by manual submissions and appeals.",
    solution: "We developed an intelligent claims automation system that validates claims pre-submission, flags issues, automates follow-ups, and tracks denial patterns—all while maintaining full HIPAA compliance.",
    impact: [
      { label: "Revenue Recovered", value: "$34k/yr", icon: ArrowUpRight },
      { label: "Scalability Support", value: "1k+ Appts", icon: Users },
      { label: "Denial Rate", value: "-15%", icon: Activity }
    ],
    image: medicalImg,
    tags: ["HIPAA", "Revenue Cycle", "Validation"]
  },
  {
    title: "Solo Law Practice",
    subtitle: "Attorney Referral Automation",
    industry: "Legal Services",
    problem: "A NJ solo practitioner was spending 20-30 minutes daily on manual lead generation research. Their most effective channel (attorney referrals) converted at 25%, but scaling manually was unsustainable.",
    solution: "We built an AI referral network system that scans databases, scores potential sources based on 50+ signals (practice area, workload), and generates hyper-personalized outreach emails for review.",
    impact: [
      { label: "Hours Saved Monthly", value: "15-20", icon: Clock },
      { label: "Outreach Volume", value: "5x", icon: TrendingUp },
      { label: "Monthly Revenue", value: "+$1.5k", icon: ArrowUpRight }
    ],
    image: legalImg,
    tags: ["Automation", "Lead Gen", "NLP"]
  }
];

export function CaseStudies() {
  return (
    <section className="py-32 bg-background relative overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20 text-center md:text-left flex flex-col md:flex-row justify-between items-end">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4 block">Proven Impact</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white">Case Studies</h2>
          </div>
          <p className="text-white/50 max-w-md mt-6 md:mt-0 text-right hidden md:block">
            Active implementations delivering value. <br/>
            Results projected based on initial pilot data.
          </p>
        </div>

        <div className="space-y-24">
          {cases.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-1/2 relative group">
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none" />
                <div className="rounded-none overflow-hidden border border-white/10 relative aspect-video lg:aspect-[4/3]">
                   {/* Placeholder for generated image - using a gradient for now if image fails */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black z-0" /> 
                  <img 
                    src={study.image} 
                    alt={study.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105 relative z-10 mix-blend-luminosity group-hover:mix-blend-normal"
                  />
                </div>
                
                {/* Tags */}
                <div className="flex gap-2 mt-4 flex-wrap">
                  {study.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] font-mono uppercase tracking-widest px-2 py-1 border border-white/10 text-white/60 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2 space-y-8">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-8 h-[1px] bg-white/30"></span>
                    <span className="text-xs font-mono uppercase tracking-widest text-white/60">{study.industry}</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-serif text-white mb-2">{study.title}</h3>
                  <p className="text-xl text-white/80 font-light italic">{study.subtitle}</p>
                </div>

                <div className="space-y-6 text-white/60 font-light leading-relaxed">
                  <div>
                    <strong className="text-white/90 block mb-1 font-medium">The Challenge:</strong>
                    {study.problem}
                  </div>
                  <div>
                    <strong className="text-white/90 block mb-1 font-medium">The A&T Solution:</strong>
                    {study.solution}
                  </div>
                </div>

                {/* Impact Metrics */}
                <div className="relative pt-6 border-t border-white/10">
                  <div className="absolute -top-3 left-0 md:left-auto md:right-0 bg-white/10 backdrop-blur-md px-2 py-1 rounded border border-white/10">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/80">Projected Impact</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {study.impact.map((metric, i) => (
                      <div key={i} className="text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start gap-2 text-white/40 mb-1">
                          <metric.icon size={14} />
                          <span className="text-[10px] font-mono uppercase tracking-wider">{metric.label}</span>
                        </div>
                        <p className="text-xl md:text-2xl font-serif text-white">{metric.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
