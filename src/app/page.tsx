'use client';

import React from 'react';
import Image from "next/image";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  ExternalLink, 
  Code2, 
  Cpu, 
  Briefcase, 
  GraduationCap, 
  Calendar,
  ArrowRight,
  Send,
  Globe,
  Zap,
  Bot
} from "lucide-react";

export default function Home() {
  const skills = [
    { name: "React", level: "Expert", icon: <Code2 className="text-blue-400" /> },
    { name: "Next.js", level: "Advanced", icon: <Globe className="text-white" /> },
    { name: "Python", level: "Specialist", icon: <Zap className="text-yellow-500" /> },
    { name: "Node.js", level: "Expert", icon: <Cpu className="text-green-500" /> },
  ];

  const timeline = [
    {
      role: "Digital Development Student",
      company: "ISGI",
      period: "2023 - Present",
      description: "Deep-diving into full-stack architecture, automation workflows, and modern web technologies.",
      icon: <GraduationCap className="text-indigo-400" />
    },
    {
      role: "Software Engineer & Automation Specialist",
      company: "Freelance",
      period: "2024 - Present",
      description: "Building intelligent automated systems and scalable applications for global clients.",
      icon: <Briefcase className="text-cyan-400" />
    }
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30 font-sans overflow-x-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10">
        {/* --- HERO SECTION --- */}
        <section className="max-w-7xl mx-auto px-6 pt-32 pb-24 lg:pt-48">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-10 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-indigo-500/20 text-indigo-400 text-sm font-medium animate-fade-in">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                </span>
                Active Freelancer
              </div>

              <div className="space-y-6">
                <h1 className="text-6xl lg:text-8xl font-black tracking-tight text-white leading-[1]">
                  Bilal <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400">
                    Chouichou
                  </span>
                </h1>
                <p className="max-w-2xl text-xl text-slate-400 leading-relaxed mx-auto lg:mx-0">
                  Building the next generation of <span className="text-slate-200">intelligent automated systems</span> and 
                  high-performance <span className="text-slate-200">full-stack applications</span>.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6">
                <button className="px-8 py-4 rounded-2xl bg-white text-black font-bold hover:bg-indigo-50 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-white/5">
                  Get in Touch
                </button>
                <div className="flex items-center gap-4">
                  <a href="https://github.com/wolfx01" target="_blank" className="p-4 rounded-2xl glass glass-hover transition-all text-white">
                    <Github size={24} />
                  </a>
                  <a href="https://www.linkedin.com/in/bilal-chouichou-323086287/" target="_blank" className="p-4 rounded-2xl glass glass-hover transition-all text-white">
                    <Linkedin size={24} />
                  </a>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="relative w-72 h-72 lg:w-96 lg:h-96">
                <div className="absolute inset-0 rounded-[40px] bg-gradient-to-br from-indigo-500 via-blue-500 to-cyan-500 blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" />
                <div className="absolute inset-0 rounded-[40px] glass animate-pulse-glow border-2 transition-all duration-700 overflow-hidden">
                  <Image
                    src="/image.png"
                    alt="Bilal Chouichou"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    priority
                  />
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 p-6 rounded-3xl glass border-indigo-500/30 shadow-2xl animate-fade-in backdrop-blur-xl">
                <Bot className="text-indigo-400 animate-bounce" size={32} />
              </div>
            </div>
          </div>
        </section>

        {/* --- BENTO GRID PROJECTS --- */}
        <section className="max-w-7xl mx-auto px-6 py-32">
          <div className="space-y-4 mb-16">
            <h2 className="text-4xl lg:text-6xl font-black text-white">Featured <span className="text-slate-700">Work</span></h2>
            <p className="text-slate-500 font-mono">Bento Grid View v1.0</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto">
            {/* Big Card - Explo */}
            <div className="md:col-span-8 group relative rounded-[40px] glass border-slate-800/50 overflow-hidden min-h-[400px]">
              <div className="absolute inset-0 z-0">
                <Image 
                  src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1200" 
                  alt="Explo App" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              </div>
              <div className="relative z-10 p-10 h-full flex flex-col justify-end">
                <div className="space-y-4">
                  <span className="px-4 py-1 rounded-full glass border-indigo-500/30 text-indigo-400 text-xs font-mono">Mobile App</span>
                  <h3 className="text-4xl font-black text-white uppercase italic">Explo - Travel</h3>
                  <p className="max-w-md text-slate-400">Revolutionizing the way people plan and experience travel through intelligent UI and data-driven insights.</p>
                  <div className="flex gap-4 pt-4">
                    <a href="https://github.com/wolfx01" target="_blank" className="flex items-center gap-2 text-white font-bold hover:text-indigo-400 transition-colors group/btn">
                      View Source <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Square Card - AI Systems */}
            <div className="md:col-span-4 group relative rounded-[40px] bg-indigo-600 overflow-hidden min-h-[400px]">
              <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.2),transparent)]" />
              <div className="relative z-10 p-10 h-full flex flex-col justify-between">
                <Bot size={48} className="text-white opacity-40 group-hover:rotate-12 transition-transform duration-500" />
                <div className="space-y-4 text-white">
                  <h3 className="text-3xl font-black uppercase leading-tight">AI Automation <br /> Systems</h3>
                  <p className="text-indigo-100/70 text-sm">LLM integration & custom workflow automation.</p>
                  <a href="https://github.com/wolfx01" target="_blank" className="inline-flex p-3 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
            </div>

            {/* Long Card - Stats */}
            <div className="md:col-span-4 group relative rounded-[40px] glass border-slate-800/50 p-10 flex flex-col justify-between overflow-hidden">
               <div className="absolute top-0 right-0 p-8">
                 <div className="w-12 h-12 rounded-full border border-indigo-500/30 flex items-center justify-center">
                    <Zap className="text-indigo-400" size={20} />
                 </div>
               </div>
               <div>
                  <h4 className="text-5xl font-black text-white italic">20</h4>
                  <p className="text-slate-500 font-mono uppercase tracking-widest text-xs mt-2">Years of Age</p>
               </div>
               <p className="text-slate-400 text-sm leading-relaxed italic border-l-2 border-indigo-500 pl-4">
                 Focusing on the future of autonomous software.
               </p>
            </div>

            {/* Wide Card - FullStack */}
            <div className="md:col-span-8 group relative rounded-[40px] glass border-slate-800/50 p-10 overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 h-full items-center">
                <div className="space-y-6">
                  <h3 className="text-3xl font-black text-white uppercase italic leading-none">Full-Stack <br /> Mastery</h3>
                  <p className="text-slate-400 text-sm">Specializing in Next.js, PostgreSQL, and high-performance APIs.</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="w-8 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full opacity-40" />
                    ))}
                  </div>
                </div>
                <div className="relative h-32 flex items-center justify-center">
                  <Code2 size={80} className="text-slate-800 absolute opacity-20 group-hover:scale-110 transition-transform duration-700" />
                  <div className="flex -space-x-4">
                    {skills.map((s, i) => (
                      <div key={i} className="w-16 h-16 rounded-2xl glass flex items-center justify-center border-white/10 hover:-translate-y-2 transition-transform cursor-pointer shadow-2xl">
                        {s.icon}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- GLASS SKILLS --- */}
        <section className="max-w-7xl mx-auto px-6 py-32 bg-slate-950/50">
           <div className="grid lg:grid-cols-2 gap-24 items-center">
              <div className="space-y-8">
                 <h2 className="text-4xl lg:text-6xl font-black text-white leading-tight uppercase italic">Technical <br /> <span className="text-slate-700">Capabilities</span></h2>
                 <p className="text-slate-400 text-lg">My toolkit is built on speed, reliability, and modern standards. I focus on creating value through code.</p>
                 <div className="grid sm:grid-cols-2 gap-6">
                    {skills.map((skill, i) => (
                      <div key={i} className="p-6 rounded-3xl glass glass-hover transition-all space-y-4">
                        <div className="flex items-center justify-between">
                          {skill.icon}
                          <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest">{skill.level}</span>
                        </div>
                        <h4 className="text-xl font-bold text-white">{skill.name}</h4>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="relative aspect-square">
                 <div className="absolute inset-0 glass rounded-[60px] flex items-center justify-center p-12">
                    <div className="space-y-8 w-full">
                       {/* Timeline Items */}
                       {timeline.map((item, i) => (
                         <div key={i} className="relative flex gap-8 group">
                            <div className="flex flex-col items-center">
                               <div className="p-4 rounded-2xl glass border-white/10 z-10 group-hover:border-indigo-500/30 transition-colors">
                                  {item.icon}
                               </div>
                               {i !== timeline.length - 1 && <div className="w-0.5 h-full bg-slate-800 my-2" />}
                            </div>
                            <div className="pt-2 space-y-2">
                               <span className="text-xs font-mono text-slate-500">{item.period}</span>
                               <h4 className="text-xl font-bold text-white">{item.role}</h4>
                               <p className="text-indigo-400 font-bold text-sm uppercase tracking-wider">{item.company}</p>
                               <p className="text-sm text-slate-500 leading-relaxed">{item.description}</p>
                            </div>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* --- CONTACT SECTION --- */}
        <section className="max-w-4xl mx-auto px-6 py-48 text-center">
           <div className="space-y-12">
              <div className="space-y-4">
                <h3 className="text-indigo-400 font-mono tracking-[0.4em] uppercase text-sm">Initiate Protocol</h3>
                <h2 className="text-5xl lg:text-7xl font-black text-white italic">READY TO <span className="text-slate-800">BUILD?</span></h2>
              </div>
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                 <a href="mailto:itsbilalchouichou@gmail.com" className="w-full md:w-auto px-10 py-5 rounded-2xl glass glass-hover border-white/10 flex items-center justify-center gap-3 text-white font-bold transition-all">
                    <Mail size={20} className="text-indigo-400" /> EMAIL ME
                 </a>
                 <a href="tel:0658013891" className="w-full md:w-auto px-10 py-5 rounded-2xl glass glass-hover border-white/10 flex items-center justify-center gap-3 text-white font-bold transition-all">
                    <Phone size={20} className="text-cyan-400" /> CALL DIRECT
                 </a>
              </div>

              <div className="pt-24 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-8">
                 <p className="text-slate-600 font-mono text-xs uppercase tracking-[0.2em]">&copy; 2026 BILAL CHOUICHOU / CODE OPS</p>
                 <div className="flex items-center gap-8">
                    <a href="https://github.com/wolfx01" target="_blank" className="text-slate-600 hover:text-white transition-colors"><Github size={20} /></a>
                    <a href="https://www.linkedin.com/in/bilal-chouichou-323086287/" target="_blank" className="text-slate-600 hover:text-white transition-colors"><Linkedin size={20} /></a>
                 </div>
              </div>
           </div>
        </section>
      </div>
    </main>
  );
}
