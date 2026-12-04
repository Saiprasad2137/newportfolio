import { motion } from 'framer-motion';
import { developerInfo } from '../../data/developerInfo';
import { ContactForm } from './ContactForm';
import { Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from '../common/BrandIcons';

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-8 sm:py-10 relative overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-[#9E4420]">
            Contact
          </span>
          <h2
            id="contact-heading"
            className="mt-2 text-3xl sm:text-4xl font-bold text-[#221D18] tracking-[-0.02em]"
          >
            Get in Touch
          </h2>
          <p className="mt-3 text-[#5C5147] text-sm sm:text-base">
            Open to software engineering internships, full-time roles, and technical collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <div className="glass-panel p-6 sm:p-8 rounded-2xl space-y-6">
              <h3 className="text-xl font-bold text-[#221D18]">Direct Channels</h3>
              <p className="text-[#5C5147] text-xs sm:text-sm leading-relaxed">
                Reach out directly via email or social links, or compose a validated inquiry using the form.
              </p>

              <div className="space-y-3 font-mono text-xs">
                <a
                  href={`mailto:${developerInfo.email}`}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#EDE4D5]/70 border border-[#DDD1C0] hover:border-[#B4532A] text-[#221D18] transition-colors"
                >
                  <div className="p-2 rounded-lg bg-[#B4532A]/15 text-[#9E4420]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] text-[#7E7266] block">EMAIL</span>
                    <span className="text-sm font-medium truncate block">{developerInfo.email}</span>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#EDE4D5]/70 border border-[#DDD1C0] text-[#221D18]">
                  <div className="p-2 rounded-lg bg-[#3F624D]/15 text-[#2F4E3C]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#7E7266] block">LOCATION</span>
                    <span className="text-sm font-medium">{developerInfo.location}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <span className="text-xs font-mono text-[#7E7266] block mb-3">PROFILES</span>
                <div className="flex items-center gap-3">
                  <a
                    href={developerInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub profile"
                    className="p-3 rounded-xl bg-[#EDE4D5] border border-[#DDD1C0] text-[#221D18] hover:border-[#B4532A] transition-colors"
                  >
                    <GithubIcon className="w-5 h-5" />
                  </a>
                  <a
                    href={developerInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn profile"
                    className="p-3 rounded-xl bg-[#EDE4D5] border border-[#DDD1C0] text-[#221D18] hover:border-[#B4532A] transition-colors"
                  >
                    <LinkedinIcon className="w-5 h-5" />
                  </a>
                  <a
                    href={developerInfo.twitter}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Twitter profile"
                    className="p-3 rounded-xl bg-[#EDE4D5] border border-[#DDD1C0] text-[#221D18] hover:border-[#B4532A] transition-colors"
                  >
                    <TwitterIcon className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass-panel-glow p-6 sm:p-8 rounded-2xl"
          >
            <h3 className="text-xl font-bold text-[#221D18] mb-1.5">Send a Message</h3>
            <p className="text-xs sm:text-sm text-[#5C5147] mb-6">
              Fill out the form below to send a message.
            </p>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
