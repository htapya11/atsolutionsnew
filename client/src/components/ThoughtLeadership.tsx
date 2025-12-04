import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import article1 from "@assets/generated_images/abstract_concept_of_future_automation_workflow.png";
import article2 from "@assets/generated_images/abstract_representation_of_neural_network_architecture.png";
import article3 from "@assets/generated_images/abstract_visualization_of_ai_processing_data_streams.png";

const articles = [
  {
    title: "The Algorithmic Enterprise: Beyond Efficiency",
    category: "Strategic Vision",
    date: "Oct 12, 2024",
    excerpt: "Why the next generation of business leaders won't just use AI tools—they will build organizations that think.",
    image: article1,
    readTime: "5 min read"
  },
  {
    title: "Sovereign AI: The Case for Private Models",
    category: "Technical Deep Dive",
    date: "Nov 08, 2024",
    excerpt: "In an era of data leakage, self-hosted intelligence is not just a security feature—it's a competitive moat.",
    image: article2,
    readTime: "8 min read"
  },
  {
    title: "The Data Stream as a Strategic Asset",
    category: "Intelligence",
    date: "Dec 01, 2024",
    excerpt: "Converting your operational exhaust into a predictive engine that drives decision making in real-time.",
    image: article3,
    readTime: "6 min read"
  }
];

export function ThoughtLeadership() {
  return (
    <section className="py-32 bg-background border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-white/60 mb-4 block">Insights & Intelligence</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Recent Thinking</h2>
            <p className="text-white/60 text-lg font-light">
              Explorations into the evolving landscape of artificial intelligence, automation, and enterprise architecture.
            </p>
          </div>
          
          <a href="#" className="hidden md:flex items-center space-x-2 text-white/60 hover:text-white transition-colors group mt-6 md:mt-0">
            <span className="text-sm font-mono uppercase tracking-wider">View All Articles</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/9] mb-6 overflow-hidden border border-white/10">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-black/60 backdrop-blur-md border border-white/10 text-white/80 text-[10px] font-mono uppercase tracking-wider px-2 py-1">
                    {article.category}
                  </span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-white/50 font-mono uppercase tracking-wider">
                  <span>{article.date}</span>
                  <div className="flex items-center gap-1">
                    <FileText size={12} />
                    <span>{article.readTime}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-serif text-white group-hover:text-white/90 transition-colors line-clamp-2">
                  {article.title}
                </h3>
                
                <p className="text-white/60 text-sm font-light leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
                
                <div className="pt-4">
                  <span className="text-white/40 text-xs font-mono uppercase tracking-widest group-hover:text-white transition-colors flex items-center gap-2">
                    Read Article <ArrowRight size={12} className="transform -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        
        <div className="mt-12 md:hidden flex justify-center">
          <a href="#" className="flex items-center space-x-2 text-white/60 hover:text-white transition-colors group">
            <span className="text-sm font-mono uppercase tracking-wider">View All Articles</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
