import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import imgAuto from "@assets/generated_images/Abstract_glass_geometric_structure_15cd22d5.png";
import imgGrowth from "@assets/generated_images/Abstract_metallic_upward_spiral_da950dfe.png";
import imgStrategy from "@assets/generated_images/Abstract_glowing_neural_node_2643927c.png";

const services = [
  {
    title: "Workflow Architecture",
    description: "Rebuilding administrative foundations with intelligent automation. We identify bottlenecks and deploy autonomous agents to handle them.",
    image: imgAuto,
    tag: "Structure"
  },
  {
    title: "Growth Engines",
    description: "Data-driven client acquisition systems. From lead scoring to personalized outreach, we build the engines that scale your revenue.",
    image: imgGrowth,
    tag: "Scale"
  },
  {
    title: "Strategic Intelligence",
    description: "Custom LLM integration for internal knowledge bases. Turn your company's history and data into an accessible, interactive oracle.",
    image: imgStrategy,
    tag: "Insight"
  }
];

export function Services() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Curated Solutions</h2>
            <p className="text-white/60 text-lg font-light">
              Our approach is not one-size-fits-all. We architect solutions specific to your operational DNA.
            </p>
          </div>
          <div className="hidden md:block pb-2">
            <div className="h-[1px] w-32 bg-white/20"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card border-none h-full overflow-hidden group hover:bg-white/5 transition-colors duration-500">
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transform grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="text-xs font-mono uppercase tracking-wider text-white/80 border border-white/20 px-2 py-1 rounded-full backdrop-blur-sm">
                      {service.tag}
                    </span>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl font-serif text-white font-medium">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-white/60 leading-relaxed text-base">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
