'use client';

import Image from "next/image";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaReact, FaNodeJs, FaPython } from "react-icons/fa";
import { SiUpwork, SiNextdotjs, SiPostgresql, SiOpenai, SiTailwindcss, SiTypescript, SiDocker } from "react-icons/si";
import { HiCode, HiChip, HiExternalLink, HiAcademicCap, HiLightningBolt } from "react-icons/hi";

export default function Home() {
  const skills = [
    { name: "React", icon: <FaReact className="text-blue-400" /> },
    { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
    { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
    { name: "Python", icon: <FaPython className="text-yellow-500" /> },
    { name: "AI Automation", icon: <SiOpenai className="text-emerald-400" /> },
    { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-300" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" /> },
    { name: "Docker", icon: <SiDocker className="text-blue-600" /> },
  ];

  const projects = [
    {
      title: "Explo - Travel App",
      description: "A comprehensive travel companion app designed to simplify trip planning and discovery with a modern user interface.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      link: "https://github.com/wolfx01",
      image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "AI Automation Systems",
      description: "Intelligent automated workflows and backend systems that streamline complex business processes using AI integration.",
      tech: ["Python", "Node.js", "OpenAI API"],
      link: "https://github.com/wolfx01",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    }
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-indigo-500/10 blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16 md:pt-32">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-16">
          {/* Content Section */}
          <div className="flex-1 text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Available for new projects
            </div>

            <div className="space-y-4">
              <h2 className="text-indigo-400 font-mono tracking-wider text-sm md:text-base uppercase">
                Software Engineer & Automation Specialist
              </h2>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
                Bilal <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400">Chouichou</span>
              </h1>
            </div>

            <p className="max-w-xl text-lg md:text-xl text-slate-400 leading-relaxed mx-auto lg:mx-0">
              A 20-year-old developer at ISGI specializing in Digital Development. 
              I build <span className="text-slate-200">intelligent automated systems</span> and 
              <span className="text-slate-200"> full-stack applications</span> that bridge the gap 
              between complex backend logic and seamless user experiences.
            </p>

            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row items-center gap-6 py-4 justify-center lg:justify-start">
              <a href="mailto:itsbilalchouichou@gmail.com" className="flex items-center gap-2 text-slate-400 hover:text-indigo-400 transition-colors group">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 group-hover:border-indigo-500/50 group-hover:bg-indigo-500/5 transition-all">
                  <FaEnvelope size={20} className="text-indigo-400 group-hover:text-white transition-colors" />
                </div>
                <span>itsbilalchouichou@gmail.com</span>
              </a>
              <a href="tel:0658013891" className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors group">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 group-hover:border-cyan-500/50 group-hover:bg-cyan-500/5 transition-all">
                  <FaPhone size={20} className="text-cyan-400 group-hover:text-white transition-colors" />
                </div>
                <span>0658013891</span>
              </a>
            </div>

            {/* CTA & Socials */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <div className="flex items-center gap-3 pr-4 border-r border-slate-800">
                <a 
                  href="https://github.com/wolfx01" 
                  target="_blank" 
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 hover:bg-indigo-500/5 text-slate-400 hover:text-indigo-400 transition-all"
                  title="GitHub"
                >
                  <FaGithub size={24} className="text-white hover:text-indigo-400 transition-colors" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/bilal-chouichou-323086287/" 
                  target="_blank" 
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500/50 hover:bg-blue-500/5 text-slate-400 hover:text-blue-400 transition-all"
                  title="LinkedIn"
                >
                  <FaLinkedin size={24} className="text-white hover:text-blue-400 transition-colors" />
                </a>
                <a 
                  href="https://www.upwork.com/freelancers/~01308f86d3942464d4" 
                  target="_blank" 
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-green-500/50 hover:bg-green-500/5 text-slate-400 hover:text-green-400 transition-all"
                  title="Upwork"
                >
                  <SiUpwork size={24} className="text-white hover:text-green-400 transition-colors" />
                </a>
              </div>
              
              <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-semibold shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-1">
                View My Projects
              </button>
            </div>
          </div>

          {/* Profile Image Section */}
          <div className="relative">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              {/* Glowing Background Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500 via-blue-500 to-cyan-500 blur-2xl opacity-20 animate-pulse" />
              
              {/* Frame */}
              <div className="absolute inset-0 rounded-3xl border-2 border-indigo-500/30 overflow-hidden bg-slate-900 shadow-2xl">
                <Image
                  src="/image.png"
                  alt="Bilal Chouichou"
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-110"
                  priority
                />
              </div>

              {/* Decorative Elements */}
              <div className="absolute -bottom-4 -right-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
                <HiCode className="text-indigo-400" size={24} />
              </div>
              <div className="absolute -top-4 -left-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
                <HiChip className="text-cyan-400" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-slate-900">
          <div className="text-center">
            <h4 className="text-3xl font-bold text-white mb-1">ISGI</h4>
            <p className="text-slate-500 text-sm">Digital Development</p>
          </div>
          <div className="text-center">
            <h4 className="text-3xl font-bold text-white mb-1">20</h4>
            <p className="text-slate-500 text-sm">Years Old</p>
          </div>
          <div className="text-center">
            <h4 className="text-3xl font-bold text-white mb-1">Full-Stack</h4>
            <p className="text-slate-500 text-sm">Applications</p>
          </div>
          <div className="text-center">
            <h4 className="text-3xl font-bold text-white mb-1">Automated</h4>
            <p className="text-slate-500 text-sm">Systems</p>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16 space-y-4">
          <h3 className="text-indigo-400 font-mono uppercase tracking-[0.2em] text-sm">Knowledge Base</h3>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Technical <span className="text-slate-500">Skills</span></h2>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <div 
              key={index} 
              className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all group text-center space-y-4"
            >
              <div className="text-4xl flex justify-center group-hover:scale-110 transition-transform duration-300">
                {skill.icon}
              </div>
              <p className="font-medium text-slate-300 group-hover:text-white transition-colors">{skill.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4 text-center md:text-left">
          <div className="space-y-4">
            <h3 className="text-cyan-400 font-mono uppercase tracking-[0.2em] text-sm">Selected Work</h3>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Featured <span className="text-slate-500">Projects</span></h2>
          </div>
          <a href="https://github.com/wolfx01" target="_blank" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group">
            View all on GitHub <HiExternalLink className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-indigo-500/30 transition-all">
              {/* Project Image */}
              <div className="aspect-video relative overflow-hidden">
                <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors z-10" />
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              {/* Project Content */}
              <div className="p-8 space-y-6">
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors">{project.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{project.description}</p>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-slate-800 text-xs font-medium text-slate-300 border border-slate-700">
                      {t}
                    </span>
                  ))}
                </div>

                <a 
                  href={project.link} 
                  target="_blank"
                  className="inline-flex items-center gap-2 text-white font-medium hover:text-indigo-400 transition-colors"
                >
                  View Repository <FaGithub />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Me Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        <div className="rounded-3xl bg-slate-900/50 border border-slate-800 p-8 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-indigo-400 font-mono uppercase tracking-[0.2em] text-sm">My Journey</h3>
                <h2 className="text-4xl font-bold text-white">About <span className="text-slate-500">Me</span></h2>
              </div>
              
              <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
                <p>
                  I am currently a student at <span className="text-white font-medium">ISGI</span>, 
                  where I am deep-diving into the world of <span className="text-white font-medium">Digital Development</span>. 
                  At 20, my focus is on mastering the intersection of robust backend systems and intuitive user interfaces.
                </p>
                <p>
                  My passion lies in <span className="text-white font-medium">AI Automation</span>. I believe that the future of software 
                  engineering is in building systems that aren't just functional, but intelligent and self-optimizing.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-8">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
                    <HiAcademicCap size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">ISGI Student</h4>
                    <p className="text-sm text-slate-500">Digital Development</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400">
                    <HiLightningBolt size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Automation</h4>
                    <p className="text-sm text-slate-500">Specialist Focus</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative aspect-square lg:aspect-auto lg:h-full">
               <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent rounded-2xl border border-slate-800 p-4">
                  <div className="h-full w-full rounded-xl border border-slate-800 bg-slate-950/50 flex flex-col items-center justify-center text-center p-8 space-y-4">
                    <div className="text-6xl">🚀</div>
                    <h3 className="text-xl font-bold text-white">Bridging the Gap</h3>
                    <p className="text-slate-400">I specialize in connecting complex backend logic with seamless user experiences.</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 max-w-6xl mx-auto px-6 py-16 border-t border-slate-900">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl font-bold text-white">Bilal <span className="text-indigo-400">Chouichou</span></h2>
            <p className="text-slate-500">Building the next generation of automated systems.</p>
          </div>

          <div className="flex items-center gap-6">
            <a href="https://github.com/wolfx01" target="_blank" className="text-slate-400 hover:text-white transition-colors">
              <FaGithub size={24} />
            </a>
            <a href="https://www.linkedin.com/in/bilal-chouichou-323086287/" target="_blank" className="text-slate-400 hover:text-white transition-colors">
              <FaLinkedin size={24} />
            </a>
            <a href="https://www.upwork.com/freelancers/~01308f86d3942464d4" target="_blank" className="text-slate-400 hover:text-white transition-colors">
              <SiUpwork size={24} />
            </a>
          </div>
        </div>
        
        <div className="mt-12 text-center text-slate-600 text-sm">
          &copy; {new Date().getFullYear()} Bilal Chouichou. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
