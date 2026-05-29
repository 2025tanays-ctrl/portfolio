import { motion } from 'framer-motion';

const WORDS = ['clean', 'responsive', 'practical'];

export default function Hero() {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      {/* Ambient glow blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-700/10 blur-[120px] pointer-events-none animate-glow-pulse" />
      <div className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] rounded-full bg-purple-900/20 blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-purple-500/25 bg-purple-500/8 text-purple-300/80 text-xs font-body tracking-widest uppercase mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          B.Tech CSE · First Year
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl sm:text-7xl md:text-8xl font-extrabold leading-[0.95] tracking-tight mb-6"
        >
          <span className="block text-white">Tanay</span>
          <span className="block gradient-text text-glow">Siddharth</span>
          <span className="block text-white/80">Shelar</span>
        </motion.h1>

        {/* Role pill */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.8 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-purple-500/60" />
          <span className="font-display text-sm font-semibold tracking-[0.25em] text-purple-300 uppercase">
            Full Stack Developer
          </span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-purple-500/60" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="font-body text-white/45 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-10"
        >
          Focused on building{' '}
          {WORDS.map((w, i) => (
            <span key={w}>
              <span className="text-purple-300/80">{w}</span>
              {i < WORDS.length - 1 ? ', ' : ' '}
            </span>
          ))}
          web applications using modern JavaScript and React.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollTo('#projects')}
            className="group relative px-7 py-3 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-body font-medium text-sm transition-all duration-200 glow-purple hover:glow-purple-strong"
          >
            View Projects
            <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform duration-200">→</span>
          </button>
          <button
            onClick={() => scrollTo('#contact')}
            className="px-7 py-3 rounded-full border border-white/15 text-white/70 hover:text-white hover:border-white/30 font-body font-medium text-sm transition-all duration-200 hover:bg-white/5"
          >
            Contact Me
          </button>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        >
          <span className="text-white/20 text-xs font-body tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
