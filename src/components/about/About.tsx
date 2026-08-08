import { motion } from 'framer-motion';
import { developerInfo } from '../../data/developerInfo';
import { CareerTimeline } from './CareerTimeline';
import { MapPin, Code, Cpu, GraduationCap, CheckCircle2 } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-3"
          >
            <Code className="w-3.5 h-3.5" />
            <span>01 // ABOUT & ACADEMICS</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Engineering <span className="text-gradient">Full-Stack & AI Solutions</span>
          </motion.h2>
        </div>

        {/* 2-Column Grid: Left Profile Card, Right Bio & Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          
          {/* Left Column: Interactive Glass Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 glass-panel-glow p-6 sm:p-8 rounded-3xl border border-white/10 relative group"
          >
            {/* Avatar Container */}
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-6 bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 p-1 shadow-2xl">
              <div className="w-full h-full bg-slate-900 rounded-[14px] flex flex-col items-center justify-center relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
                {/* Visual Avatar Graphic */}
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-500 to-violet-500 flex items-center justify-center text-3xl font-extrabold text-white shadow-xl mb-3">
                  PSPR
                </div>
                <h3 className="text-lg font-bold text-white text-center px-2">{developerInfo.fullName}</h3>
                <p className="text-xs font-mono text-blue-400 mt-1">B.Tech Computer Science & Engineering</p>

                {/* Ambient glow inside avatar box */}
                <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>

            {/* Quick Details Badges */}
            <div className="space-y-3 font-mono text-xs text-slate-300">
              <div className="flex items-center justify-between p-3 rounded-xl bg-surface/60 border border-white/5">
                <span className="flex items-center gap-2 text-slate-400">
                  <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
                  University
                </span>
                <span className="text-white font-medium text-right">LPU (CGPA: 7.62)</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-surface/60 border border-white/5">
                <span className="flex items-center gap-2 text-slate-400">
                  <Cpu className="w-3.5 h-3.5 text-purple-400" />
                  Core Stack
                </span>
                <span className="text-emerald-400 font-medium">React • Node • Laravel • C++</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-surface/60 border border-white/5">
                <span className="flex items-center gap-2 text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  Location
                </span>
                <span className="text-white font-medium">Punjab / AP, India</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio & Academic Credentials */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10"
            >
              <h3 className="text-2xl font-bold text-white mb-4">
                Hi, I'm <span className="text-blue-400">{developerInfo.fullName}</span>
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base mb-4">
                {developerInfo.bio}
              </p>
              <p className="text-slate-400 leading-relaxed text-xs sm:text-sm">
                Driven by software architecture, efficient algorithmic logic, and responsive UI design. Proven track record building full-stack Web applications (Laravel, PHP, React, Node.js, Express, MongoDB, MySQL) and AI/DSA interview platforms in C++.
              </p>
            </motion.div>

            {/* Education Cards */}
            <div>
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-400" />
                Education & Academic Standing
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
                {developerInfo.education.map((edu) => (
                  <div key={edu.degree} className="glass-panel p-4 rounded-2xl border border-white/10 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] text-blue-400 font-bold block mb-1">{edu.period}</span>
                      <h4 className="font-bold text-white mb-1 line-clamp-2">{edu.degree}</h4>
                      <p className="text-[11px] text-slate-400 mb-2">{edu.institution}</p>
                    </div>
                    <span className="text-emerald-400 font-bold text-xs bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 w-fit">
                      {edu.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Career Timeline */}
        <div>
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-blue-400" />
            Project & Academic Journey Timeline
          </h3>
          <CareerTimeline />
        </div>

      </div>
    </section>
  );
}
