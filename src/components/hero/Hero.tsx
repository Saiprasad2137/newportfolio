import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { developerInfo } from '../../data/developerInfo';

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex items-center justify-center pt-12 pb-10 overflow-hidden scroll-mt-20"
    >
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center flex flex-col items-center space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#FBF8F3] border border-[#DDD1C0] text-xs text-[#5C5147]"
        >
          <span className="w-2 h-2 rounded-full bg-[#3F624D]" aria-hidden="true" />
          <span>{developerInfo.status}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="space-y-3"
        >
          <h1
            id="hero-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-[#221D18] leading-[1.08]"
          >
            {developerInfo.fullName}
          </h1>
          <p className="text-lg sm:text-xl font-semibold text-[#9E4420]">
            Full-Stack &amp; Systems Software Engineer
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-2xl text-[#5C5147] text-base sm:text-lg leading-relaxed"
        >
          {developerInfo.tagline}
        </motion.p>

        {/* Primary Action */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap items-center justify-center gap-3 pt-1"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B4532A] hover:bg-[#9A431F] text-[#FBF8F3] font-medium text-sm transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Get in Touch</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
