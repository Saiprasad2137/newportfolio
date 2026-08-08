import { motion } from 'framer-motion';
import { developerInfo } from '../../data/developerInfo';
import { ContactForm } from './ContactForm';
import { Mail, MapPin, MessageSquare, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../common/BrandIcons';

export function ContactSection() {
  return (
    <section id="contact" className="py-24 relative bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-3"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>06 // INITIATE CONTACT</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Let's Build <span className="text-gradient">Something Amazing</span>
          </motion.h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base">
            Have a project in mind, a job opportunity, or just want to connect? Send a message below!
          </p>
        </div>

        {/* Split Screen Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
              <h3 className="text-2xl font-bold text-white">
                Get In Touch Direct
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                I am actively seeking full-stack engineering roles, freelance SaaS projects, and AI development opportunities.
              </p>

              <div className="space-y-4 font-mono text-xs">
                <a
                  href={`mailto:${developerInfo.email}`}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-surface/60 border border-white/5 hover:border-blue-500/40 text-slate-200 hover:text-white transition-colors group"
                >
                  <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">EMAIL DIRECT</span>
                    <span className="text-sm font-semibold">{developerInfo.email}</span>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-4 rounded-2xl bg-surface/60 border border-white/5 text-slate-200">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">LOCATION</span>
                    <span className="text-sm font-semibold">{developerInfo.location}</span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-2">
                <span className="text-xs font-mono text-slate-400 block mb-3">CONNECT ON SOCIAL</span>
                <div className="flex items-center gap-3">
                  <a
                    href={developerInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-surface/80 border border-white/10 text-slate-300 hover:text-white hover:border-blue-500/40 transition-all"
                    title="GitHub"
                  >
                    <GithubIcon className="w-5 h-5" />
                  </a>
                  <a
                    href={developerInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-surface/80 border border-white/10 text-slate-300 hover:text-white hover:border-blue-500/40 transition-all"
                    title="LinkedIn"
                  >
                    <LinkedinIcon className="w-5 h-5" />
                  </a>
                  <a
                    href={developerInfo.twitter}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-surface/80 border border-white/10 text-slate-300 hover:text-white hover:border-blue-500/40 transition-all"
                    title="Twitter"
                  >
                    <TwitterIcon className="w-5 h-5" />
                  </a>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass-panel-glow p-8 rounded-3xl border border-white/10"
          >
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-400" />
              Send a Direct Message
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mb-6">
              Fill out the details below and I'll respond within 24 hours.
            </p>

            <ContactForm />
          </motion.div>

        </div>

      </div>
    </section>
  );
}
