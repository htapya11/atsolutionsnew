import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { ArrowUpRight, Clock, TrendingUp, Users, Activity, Plus, X } from "lucide-react";
import legalImg from "@assets/generated_images/abstract_legal_scale_concept.png";
import medicalImg from "@assets/generated_images/abstract_medical_data_flow.png";

const cases = [
  {
    title: "Physical Therapy Practice",
    subtitle: "Claims Processing Automation",
    industry: "Healthcare",
    problem: "A growing practice processing hundreds of claims monthly faced a 15% denial rate, translating to ~$34k in annual revenue leakage. Staff were bogged down by manual submissions and appeals.",
    solution: "We developed an intelligent claims automation system that validates claims pre submission, flags issues, automates follow ups, and tracks denial patterns—all while maintaining full HIPAA compliance.",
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
    problem: "A NJ solo practitioner was spending 20 to 30 minutes daily on manual lead generation research. Their most effective channel (attorney referrals) converted at 25%, but scaling manually was unsustainable.",
    solution: "We built an AI referral network system that scans databases, scores potential sources based on 50+ signals (practice area, workload), and generates hyper personalized outreach emails for review.",
    impact: [
      { label: "Hours Saved Monthly", value: "15 to 20", icon: Clock },
      { label: "Outreach Volume", value: "5x", icon: TrendingUp },
      { label: "Monthly Revenue", value: "+$1.5k", icon: ArrowUpRight }
    ],
    image: legalImg,
    tags: ["Automation", "Lead Gen", "NLP"]
  }
];

export function CaseStudies() {
  return (
    <section id="case-studies" className="py-20 bg-background relative overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20 text-center md:text-left flex flex-col md:flex-row justify-between items-end">
          <div className="w-full md:w-auto text-center md:text-left">
            <span className="text-xs font-mono uppercase tracking-widest text-white/60 mb-4 block">Proven Impact</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white">Case Studies</h2>
          </div>
          <p className="text-white/60 max-w-md mt-6 md:mt-0 text-center md:text-right hidden md:block mx-auto md:mx-0">
            Active implementations delivering value. <br/>
            Results projected based on initial pilot data.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cases.map((study, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group cursor-pointer"
                >
                  <div className="relative h-[400px] border border-white/10 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10 transition-opacity duration-500 opacity-80 md:group-hover:opacity-60" />
                    
                    {/* Background Image */}
                    <img 
                      src={study.image} 
                      alt={study.title}
                      className="w-full h-full object-cover grayscale-0 md:grayscale transition-all duration-700 md:group-hover:grayscale-0 md:group-hover:scale-105"
                    />

                    {/* Overlay Content */}
                    <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end">
                      <div className="transform transition-transform duration-500 translate-y-4 group-hover:translate-y-0">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-mono uppercase tracking-widest text-white/60 border border-white/20 px-2 py-1 rounded-full backdrop-blur-sm">
                            {study.industry}
                          </span>
                          <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center bg-black/50 backdrop-blur-sm opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                            <Plus className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        
                        <h3 className="text-3xl font-serif text-white mb-2">{study.title}</h3>
                        <p className="text-white/60 font-light text-sm line-clamp-2 group-hover:text-white/80 transition-colors">
                          {study.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </DialogTrigger>

              <DialogContent className="max-w-4xl bg-background border-white/10 p-0 overflow-hidden gap-0 max-h-[85vh] overflow-y-auto">
                <DialogClose className="fixed md:absolute right-4 top-4 z-50 p-2 rounded-full bg-black/50 text-white hover:bg-white hover:text-black transition-all backdrop-blur-sm border border-white/10">
                  <X className="h-5 w-5" />
                  <span className="sr-only">Close</span>
                </DialogClose>
                <div className="flex flex-col lg:flex-row h-full">
                  {/* Modal Image Side */}
                  <div className="w-full lg:w-1/3 relative h-48 lg:h-auto">
                    <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-transparent to-background z-10" />
                    <img 
                      src={study.image} 
                      alt={study.title}
                      className="w-full h-full object-cover grayscale"
                    />
                  </div>

                  {/* Modal Content Side */}
                  <div className="w-full lg:w-2/3 p-8 lg:p-12 space-y-8 bg-background">
                    <DialogHeader>
                      <div className="flex items-center gap-3 mb-4">
                         <span className="w-8 h-[1px] bg-white/30"></span>
                         <span className="text-xs font-mono uppercase tracking-widest text-white/60">{study.industry}</span>
                      </div>
                      <DialogTitle className="text-3xl md:text-4xl font-serif text-white mb-2">
                        {study.title}
                      </DialogTitle>
                      <DialogDescription className="text-xl text-white/80 font-light italic">
                        {study.subtitle}
                      </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-6 text-white/60 font-light leading-relaxed border-t border-white/10 pt-6">
                      <div>
                        <strong className="text-white/90 block mb-2 font-medium font-sans">The Challenge</strong>
                        <p>{study.problem}</p>
                      </div>
                      <div>
                        <strong className="text-white/90 block mb-2 font-medium font-sans">The A&T Solution</strong>
                        <p>{study.solution}</p>
                      </div>
                    </div>

                    <div className="relative pt-8 border-t border-white/10 mt-8">
                      <div className="absolute -top-3 left-0 bg-white/10 backdrop-blur-md px-2 py-1 rounded border border-white/10">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-white/80">Projected Impact</span>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        {study.impact.map((metric, i) => (
                          <div key={i} className="text-left">
                            <div className="flex items-center gap-2 text-white/40 mb-1">
                              <metric.icon size={14} />
                              <span className="text-[10px] font-mono uppercase tracking-wider hidden sm:inline">{metric.label}</span>
                            </div>
                            <p className="text-lg md:text-2xl font-serif text-white">{metric.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
