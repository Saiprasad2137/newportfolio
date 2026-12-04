import { useState } from 'react';
import { motion } from 'framer-motion';
import { developerInfo } from '../../data/developerInfo';
import { MapPin, Code, Cpu, GraduationCap } from 'lucide-react';

export function About() {
  const [imgError, setImgError] = useState(false);
  const rawAvatar = developerInfo.avatarUrl?.trim();
  const avatarSrc = rawAvatar
    ? rawAvatar.startsWith('http') || rawAvatar.startsWith('data:')
      ? rawAvatar
      : `${import.meta.env.BASE_URL}${rawAvatar.replace(/^\/+/, '')}`
    : '';
  const showPhoto = Boolean(avatarSrc) && !imgError;

  return (
    <section id="about" aria-labelledby="about-heading" className="py-8 sm:py-10 relative overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-[#9E4420]">
            About &amp; Academics
          </span>
          <h2
            id="about-heading"
            className="mt-2 text-3xl sm:text-4xl font-bold text-[#221D18] tracking-[-0.02em]"
          >
            Engineering Full-Stack &amp; Algorithmic Systems
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Compact Profile Box */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4 glass-panel-glow p-5 rounded-2xl"
          >
            <div className="flex items-center gap-3.5 pb-4 mb-4 border-b border-[#DDD1C0]">
              <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-[#EDE4D5] border border-[#DDD1C0]">
                {showPhoto ? (
                  <img
                    src={avatarSrc}
                    alt={`${developerInfo.fullName} portrait`}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-[#231D17] flex items-center justify-center text-base font-bold tracking-wider text-[#F5EFE6]">
                    PSPR
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-[#221D18] truncate">
                  {developerInfo.fullName}
                </h3>
                <p className="text-[11px] font-mono text-[#9E4420] mt-0.5 leading-snug">
                  B.Tech Computer Science &amp; Engineering
                </p>
              </div>
            </div>

            <div className="space-y-2 font-mono text-[11px] text-[#221D18]">
              <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#EDE4D5]/70 border border-[#DDD1C0]">
                <span className="flex items-center gap-1.5 text-[#5C5147] shrink-0">
                  <GraduationCap className="w-3.5 h-3.5 text-[#B4532A]" />
                  University
                </span>
                <span className="text-[#221D18] font-medium text-right">LPU (7.62 CGPA)</span>
              </div>

              <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#EDE4D5]/70 border border-[#DDD1C0]">
                <span className="flex items-center gap-1.5 text-[#5C5147] shrink-0">
                  <Cpu className="w-3.5 h-3.5 text-[#9B6A2F]" />
                  Stack
                </span>
                <span className="text-[#221D18] font-medium text-right truncate">React • Node • Laravel • C++</span>
              </div>

              <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#EDE4D5]/70 border border-[#DDD1C0]">
                <span className="flex items-center gap-1.5 text-[#5C5147] shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-[#3F624D]" />
                  Location
                </span>
                <span className="text-[#221D18] font-medium text-right">Punjab / AP, India</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio & Academics */}
          <div className="lg:col-span-8 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="glass-panel p-6 sm:p-8 rounded-2xl space-y-4"
            >
              <h3 className="text-xl font-bold text-[#221D18] flex items-center gap-2">
                <Code className="w-5 h-5 text-[#B4532A]" />
                Background &amp; Engineering Focus
              </h3>
              <p className="text-[#221D18] leading-relaxed text-sm sm:text-base">
                {developerInfo.bio}
              </p>
              <p className="text-[#5C5147] leading-relaxed text-xs sm:text-sm">
                Focused on clean software architecture, efficient algorithmic logic, and responsive UI engineering—delivering role-based dashboards, RESTful APIs, and adaptive C++ interview simulators from concept to deployment.
              </p>
            </motion.div>

            <div>
              <h3 className="text-base font-semibold text-[#221D18] mb-4 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#B4532A]" />
                Education &amp; Academic Standing
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
                {developerInfo.education.map((edu) => (
                  <div key={edu.degree} className="glass-panel p-4 rounded-xl flex flex-col justify-between gap-3">
                    <div>
                      <span className="text-[11px] text-[#9E4420] font-semibold block mb-1">{edu.period}</span>
                      <h4 className="font-semibold text-[#221D18] mb-1">{edu.degree}</h4>
                      <p className="text-[11px] text-[#5C5147]">{edu.institution}</p>
                    </div>
                    <span className="text-[#2F4E3C] font-semibold text-xs bg-[#3F624D]/10 px-2.5 py-0.5 rounded border border-[#3F624D]/25 w-fit">
                      {edu.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
