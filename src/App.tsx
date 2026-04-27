/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useSpring } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Briefcase, 
  User, 
  Mail as MailIcon,
  ChevronRight,
  Terminal,
  MapPin,
  MessageSquare
} from "lucide-react";
import { 
  PERSONAL_INFO, 
  SKILLS, 
  PROJECTS, 
  EXPERIENCE 
} from "./constants.ts";

const SectionTitle = ({ children, icon: Icon }: { children: React.ReactNode, icon: any }) => (
  <div className="flex items-center gap-3 mb-12">
    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
      <Icon size={20} />
    </div>
    <h2 className="text-2xl font-bold tracking-tight text-white">{children}</h2>
  </div>
);

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-gray-400 selection:bg-blue-500/30 selection:text-white">
      {/* Scroll Progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-blue-500 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0a0a0b]/80 backdrop-blur-md border-b border-white/5 px-6">
        <div className="max-w-7xl mx-auto h-16 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-white font-bold text-lg"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <Terminal size={18} />
            </div>
            <span className="hidden sm:inline">MR. Setiawan</span>
          </motion.div>
          
          <div className="flex items-center gap-6 text-sm font-medium">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a 
              href="#contact" 
              className="bg-white text-black px-4 py-2 rounded-full hover:bg-gray-200 transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        
        {/* Hero Section */}
        <section id="hero" className="mb-32">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-6"
            >
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              Available for new opportunities
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight tracking-tight"
            >
              Building the future <br />
              <span className="text-gradient">one pixel at a time.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-gray-400 mb-8 leading-relaxed max-w-2xl"
            >
              {PERSONAL_INFO.bio} Currently based in {PERSONAL_INFO.location}.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <a 
                href={PERSONAL_INFO.github} 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-white font-medium"
              >
                <Github size={20} />
                GitHub
              </a>
              <a 
                href={PERSONAL_INFO.linkedin} 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-white font-medium"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
              <a 
                href="#projects" 
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition-all text-white font-medium shadow-lg shadow-blue-600/20"
              >
                View Projects
                <ChevronRight size={20} />
              </a>
            </motion.div>
          </div>
        </section>

        {/* Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* About Section */}
          <section id="about">
            <SectionTitle icon={User}>About Me</SectionTitle>
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <p className="text-lg leading-relaxed mb-6">
                I'm a dedicated software engineer with a strong foundation in both frontend and backend development. 
                I enjoy turning complex ideas into functional, user-centric applications.
              </p>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-blue-400" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MailIcon size={16} className="text-blue-400" />
                  <span>Available for Remote</span>
                </div>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills">
            <SectionTitle icon={Code2}>Skills & Expertise</SectionTitle>
            <div className="grid grid-cols-2 gap-4">
              {SKILLS.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  viewport={{ once: true }}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-colors group"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">{skill.name}</span>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest">{skill.category}</span>
                  </div>
                  <div className="h-1 w-full bg-white/5 overflow-hidden rounded-full">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      viewport={{ once: true }}
                      className="h-full bg-blue-500"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </div>

        {/* Projects Section */}
        <section id="projects" className="mt-32">
          <SectionTitle icon={Briefcase}>Featured Work</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">{project.title}</h3>
                  <p className="text-sm text-gray-400 mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] px-2 py-1 rounded-md bg-white/5 text-gray-300 border border-white/5 uppercase tracking-tighter">
                        {t}
                      </span>
                    ))}
                  </div>
                  <a href={project.link} className="inline-flex items-center gap-2 text-sm text-white font-medium hover:text-blue-400 transition-colors">
                    View Project <ExternalLink size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="mt-32">
          <SectionTitle icon={Briefcase}>Experience</SectionTitle>
          <div className="space-y-6">
            {EXPERIENCE.map((exp, idx) => (
              <motion.div
                key={exp.company + exp.period}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-8 before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[1px] before:bg-white/10"
              >
                <div className="absolute left-[-4px] top-1 w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white tracking-tight">{exp.role}</h3>
                      <p className="text-blue-400 font-medium">{exp.company}</p>
                    </div>
                    <span className="text-sm text-gray-500 font-mono">{exp.period}</span>
                  </div>
                  <p className="text-gray-400 leading-relaxed">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="mt-32 mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-12 md:p-20 rounded-[3rem] bg-gradient-to-b from-blue-600 to-blue-800 text-white relative overflow-hidden shadow-2xl shadow-blue-500/20"
          >
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Let's work together</h2>
              <p className="text-blue-100 text-lg mb-10 opacity-90">
                Have a project in mind or just want to chat about coffee and code? 
                Feel free to reach out. I'm always open to interesting collaborations.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a 
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-white text-blue-600 font-bold hover:bg-gray-100 transition-all"
                >
                  <Mail size={20} />
                  Email Me
                </a>
                <a 
                  href={PERSONAL_INFO.whatsapp}
                  target="_blank"
                  className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-black text-white font-bold hover:bg-gray-900 transition-all"
                >
                  <MessageSquare size={20} />
                  WhatsApp
                </a>
              </div>
            </div>
            
            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/5 pt-10 text-center">
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. Built with Passion & Code.
          </p>
        </footer>

      </main>
    </div>
  );
}
