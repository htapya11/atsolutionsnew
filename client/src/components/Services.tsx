import { motion } from "framer-motion";
import { ArrowRight, Layers, TrendingUp, Brain, X, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import imgAuto from "@assets/generated_images/Abstract_glass_geometric_structure_15cd22d5.png";
import imgGrowth from "@assets/generated_images/Abstract_metallic_upward_spiral_da950dfe.png";
import imgStrategy from "@assets/generated_images/Abstract_glowing_neural_node_2643927c.png";

const services = [
  {
    title: "Workflow Architecture",
    description: "Rebuilding administrative foundations with intelligent automation. We identify bottlenecks and deploy autonomous agents to handle them.",
    image: imgAuto,
    tag: "Structure",
    icon: Layers,
    accent: "bg-blue-500",
    details: [
      {
        title: "Intelligent Document Processing",
        desc: "Automated data extraction from invoices, contracts, and forms with human-in-the-loop validation."
      },
      {
        title: "ERP Integration & Sync",
        desc: "Seamless bi-directional data synchronization between legacy systems and modern dashboarding tools."
      },
      {
        title: "Administrative Agent Swarms",
        desc: "Dedicated AI agents handling scheduling, inbox triage, and routine internal communications."
      }
    ]
  },
  {
    title: "Growth Engines",
    description: "Data driven client acquisition systems. From lead scoring to personalized outreach, we build the engines that scale your revenue.",
    image: imgGrowth,
    tag: "Scale",
    icon: TrendingUp,
    accent: "bg-purple-500",
    details: [
      {
        title: "Outbound Campaign Automation",
        desc: "Automated email sequences with personalized messaging, dynamic follow-ups, and intent-based lead scoring."
      },
      {
        title: "Social Media Campaign Automation",
        desc: "Consistent multi-platform presence with automated content generation, scheduling, and engagement tracking."
      },
      {
        title: "CRM Enrichment Pipelines",
        desc: "Real-time data enrichment for prospect lists, ensuring your sales team always has the full context."
      }
    ]
  },
  {
    title: "Strategic Intelligence",
    description: "Custom LLM integration for internal knowledge bases. Turn your company's history and data into an accessible, interactive oracle.",
    image: imgStrategy,
    tag: "Insight",
    icon: Brain,
    accent: "bg-emerald-500",
    details: [
      {
        title: "Knowledge Retrieval (RAG)",
        desc: "Securely chat with your entire company history—contracts, emails, and reports—without data leaving your private cloud."
      },
      {
        title: "Predictive Analytics",
        desc: "AI-driven forecasting models for inventory management, cash flow projection, and market trend analysis."
      },
      {
        title: "Competitive Intelligence",
        desc: "Automated monitoring of competitor activities, pricing changes, and market positioning updates."
      }
    ]
  }
];

export function Services() {
  return (
    <section id="solutions" className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div className="max-w-xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif text-white mb-6"
            >
              Curated Solutions
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-white/60 text-lg font-light"
            >
              Our approach is not one size fits all. We architect solutions specific to your operational DNA.
            </motion.p>
          </div>
          <div className="hidden md:block pb-2">
            <div className="h-[1px] w-32 bg-white/20"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="group relative h-[500px] rounded-xl overflow-hidden border border-white/10 bg-black/40 backdrop-blur-sm cursor-pointer"
                >
                  {/* Background Image with Overlay */}
                  <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/90 z-10" />
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover transform grayscale-0 md:grayscale md:group-hover:grayscale-0 md:group-hover:scale-110 transition-all duration-1000 ease-out opacity-80 md:opacity-60 md:group-hover:opacity-80"
                    />
                  </div>

                  {/* Hover Glow Effect */}
                  <div className={cn(
                    "absolute inset-0 opacity-0 md:group-hover:opacity-20 transition-opacity duration-700 z-10 bg-gradient-to-tr from-transparent to-white mix-blend-overlay"
                  )} />

                  {/* Content */}
                  <div className="absolute inset-0 z-20 p-8 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-xs font-mono uppercase tracking-widest text-white/80">
                        <service.icon size={12} />
                        {service.tag}
                      </span>
                      <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transform translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-all duration-500">
                        <ArrowRight className="text-white w-4 h-4" />
                      </div>
                    </div>

                    <div className="transform translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="text-3xl font-serif text-white mb-4 md:group-hover:text-white transition-colors">
                        {service.title}
                      </h3>
                      <div className="h-[1px] w-full md:w-12 bg-white/30 mb-6 md:group-hover:w-full transition-all duration-700" />
                      <p className="text-white/80 md:text-white/60 leading-relaxed font-light text-sm md:group-hover:text-white/80 transition-colors">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </DialogTrigger>

              <DialogContent className="max-w-3xl bg-background border-white/10 p-0 overflow-hidden gap-0 max-h-[85vh] overflow-y-auto">
                <DialogClose className="fixed md:absolute right-4 top-4 z-50 p-2 rounded-full bg-black/50 text-white hover:bg-white hover:text-black transition-all backdrop-blur-sm border border-white/10">
                  <X className="h-5 w-5" />
                  <span className="sr-only">Close</span>
                </DialogClose>
                <div className="flex flex-col md:flex-row h-full">
                   {/* Left Panel - Visual */}
                   <div className="w-full md:w-1/3 relative h-48 md:h-auto overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-transparent to-background z-10" />
                      <img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-full object-cover grayscale"
                      />
                      <div className="absolute bottom-6 left-6 z-20">
                        <service.icon className="w-8 h-8 text-white mb-2" />
                        <span className="text-xs font-mono uppercase tracking-widest text-white/60">{service.tag}</span>
                      </div>
                   </div>

                   {/* Right Panel - Details */}
                   <div className="w-full md:w-2/3 p-8 md:p-10 bg-background">
                      <h3 className="text-3xl font-serif text-white mb-2">{service.title}</h3>
                      <p className="text-white/60 font-light text-sm mb-8 leading-relaxed border-b border-white/10 pb-6">
                        {service.description}
                      </p>

                      <div className="space-y-6">
                        {service.details.map((detail, i) => (
                          <div key={i} className="group/item">
                            <h4 className="text-white font-medium mb-1 flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50 group-hover/item:bg-blue-400 transition-colors"></span>
                              {detail.title}
                            </h4>
                            <p className="text-white/50 text-sm pl-3.5 border-l border-white/10 group-hover/item:border-white/30 transition-colors">
                              {detail.desc}
                            </p>
                          </div>
                        ))}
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
