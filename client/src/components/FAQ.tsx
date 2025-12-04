import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "How does A&T ensure data security?",
    answer: "Security is our bedrock. We deploy self-hosted, isolated AI instances that run within your existing private cloud infrastructure. Your proprietary data never leaves your control and is never used to train public models."
  },
  {
    question: "Will AI replace my current workforce?",
    answer: "Our philosophy is 'Augmentation, not Replacement.' We build tools that handle repetitive administrative burden, allowing your human talent to focus on high-value strategy, client relationships, and creative problem-solving."
  },
  {
    question: "What is the typical timeline for implementation?",
    answer: "We move with precision. A typical engagement starts with a 2-week audit, followed by a 4-6 week development sprint. Most clients see their first deployed agent providing value within 45 days."
  },
  {
    question: "Do I need a technical team to manage these solutions?",
    answer: "No. We build 'Day 2' operations in mind. You receive a fully managed solution with intuitive dashboards. We also offer ongoing maintenance packages to ensure your agents evolve alongside your business."
  }
];

export function FAQ() {
  return (
    <section className="py-32 bg-background border-t border-white/5 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-16 text-center">
          <span className="text-xs font-mono uppercase tracking-widest text-white/60 mb-4 block">Common Inquiries</span>
          <h2 className="text-3xl md:text-5xl font-serif text-white">Clarity & Confidence</h2>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <AccordionItem value={`item-${index}`} className="border border-white/10 bg-white/5 px-6 rounded-none data-[state=open]:bg-white/10 transition-colors">
                <AccordionTrigger className="text-white hover:text-white/80 hover:no-underline font-serif text-lg py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-white/60 font-light leading-relaxed pb-6 text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
