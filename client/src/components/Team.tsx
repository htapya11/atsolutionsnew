import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Code2, Database, Cpu, Globe, Terminal, Server } from "lucide-react";
import huzefaImg from "@assets/Screenshot_2025-12-07_at_8.27.28_PM_1765157251951.png";
import saifImg from "@assets/saif_blue_background_1765155288846.png";
import { cn } from "@/lib/utils";

const team = [
  {
    name: "Saif Abbas",
    role: "Co-Founder",
    education: "B.S. Data Science & Finance, Rutgers",
    bio: "Saif combines his expertise in data science and finance to deliver data driven AI solutions. His unique background enables him to understand both the technical and business aspects of AI implementation.",
    skills: ["AI/ML", "Data Science", "Cloud Computing", "DevOps", "MERN Stack"],
    image: saifImg,
    expertise: [
      "Specialized in machine learning model development and deployment",
      "Expert in cloud infrastructure and DevOps practices",
      "Built end to end data pipelines for business intelligence",
      "Full stack developer with MERN stack"
    ],
    links: {
      linkedin: "https://www.linkedin.com/in/saifuddin-abbas",
      email: "mailto:saif@atsolutions.ai"
    }
  },
  {
    name: "Huzefa Tapya",
    role: "Co-Founder",
    education: "B.S. Computer Science, Rutgers",
    bio: "Huzefa is a passionate technologist with expertise in building AI powered solutions. With a strong background in computer science from Rutgers University, he specializes in creating intelligent agents and full stack applications that solve real business problems.",
    skills: ["AI Agents", "Full Stack", "Python/JS", "LangChain", "FastAPI"],
    image: huzefaImg,
    expertise: [
      "Led development of multiple AI automation systems for SMBs",
      "Expert in LangChain and modern AI frameworks",
      "Built scalable backend systems using FastAPI and Python",
      "Full stack developer proficient in modern web technologies"
    ],
    links: {
      linkedin: "https://www.linkedin.com/in/huzefa-tapya",
      email: "mailto:huzefa@atsolutions.ai"
    }
  }
];

export function Team() {
  return (
    <section id="team" className="py-20 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-64 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -left-64 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono uppercase tracking-widest text-white/60 mb-4 block"
          >
            Leadership
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-white"
          >
            The Minds Behind A&T
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 max-w-6xl mx-auto">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group h-full"
            >
              <div className="bg-white/5 border border-white/10 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:border-white/20 hover:bg-white/[0.07] h-full">
                <div className="flex flex-col md:flex-row h-full">
                  {/* Image Section */}
                  <div className="md:w-2/5 relative h-80 md:h-full overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 md:hidden"></div>
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className={cn(
                        "w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 grayscale-0",
                        // member.name.includes("Huzefa") ? "scale-125 origin-top" : ""
                      )}
                    />
                  </div>

                  {/* Content Section */}
                  <div className="md:w-3/5 p-8 flex flex-col text-center md:text-left items-center md:items-start">
                    <div className="mb-6 w-full">
                      <h3 className="text-2xl font-serif text-white mb-1">{member.name}</h3>
                      <p className="text-white/70 font-mono text-sm mb-2">{member.role}</p>
                      <p className="text-white/60 text-xs tracking-wide">{member.education}</p>
                    </div>

                    <p className="text-white/70 text-sm leading-relaxed mb-6 font-light">
                      {member.bio}
                    </p>

                    <div className="mb-6">
                      <h4 className="text-xs font-mono uppercase tracking-widest text-white/30 mb-3">Core Competencies</h4>
                      <div className="flex flex-wrap gap-2">
                        {member.skills.map((skill, i) => (
                          <span key={i} className="px-2 py-1 bg-white/5 border border-white/10 rounded text-[10px] text-white/70 font-mono uppercase tracking-wider">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-auto pt-6 border-t border-white/5 flex w-full justify-center md:justify-start items-center">
                      <div className="flex space-x-4">
                        <a href={member.links.linkedin} className="text-white/60 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                          <Linkedin size={18} strokeWidth={1.5} />
                        </a>
                        <a href={member.links.email} className="text-white/60 hover:text-white transition-colors">
                          <Mail size={18} strokeWidth={1.5} />
                        </a>
                      </div>
                    </div>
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
