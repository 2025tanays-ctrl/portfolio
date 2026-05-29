import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

function AnimatedBlock({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      custom={delay}
    >
      {children}
    </motion.div>
  );
}

const stats = [
  { value: '~1yr', label: 'Web Dev Learning' },
  { value: 'B.Tech', label: 'CSE, 1st Year' },
  { value: '3+', label: 'Projects Built' },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6">
      {/* Decorative line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent to-purple-500/40" />

      <div className="max-w-5xl mx-auto">
        {/* Section label */}
        <AnimatedBlock delay={0}>
          <div className="flex items-center gap-4 mb-12">
            <span className="text-purple-400 font-display text-xs font-semibold tracking-[0.3em] uppercase">01 / About</span>
            <div className="h-px flex-1 bg-purple-500/15" />
          </div>
        </AnimatedBlock>

        <div className="grid md:grid-cols-[1fr_1px_320px] gap-12 items-start">
          {/* Text */}
          <div className="space-y-5">
            <AnimatedBlock delay={1}>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                Building things for the web,{' '}
                <span className="gradient-text">one commit at a time.</span>
              </h2>
            </AnimatedBlock>

            <AnimatedBlock delay={2}>
              <p className="font-body text-white/55 leading-relaxed">
                I'm a first-year B.Tech Computer Science Engineering student at{' '}
                <span className="text-white/80">ITM School of Future Tech, Kharghar</span>. Over the past year,
                I've been self-teaching web development — going from basic HTML pages to building full
                React applications with real functionality.
              </p>
            </AnimatedBlock>

            <AnimatedBlock delay={3}>
              <p className="font-body text-white/55 leading-relaxed">
                JavaScript and React are where most of my focus sits right now. I enjoy the process of
                taking an idea, breaking it into components, and shipping something that actually works.
                Whether it's a markdown editor or a logic-based validator, I try to write code that's
                clean and purposeful.
              </p>
            </AnimatedBlock>

            <AnimatedBlock delay={4}>
              <p className="font-body text-white/55 leading-relaxed">
                I'm still early in the journey — and that's the point. Every project teaches me something
                new, and my goal is to keep growing into a developer who can handle both the frontend and
                the backend with confidence.
              </p>
            </AnimatedBlock>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px bg-purple-500/10 self-stretch" />

          {/* Stats + detail card */}
          <div className="space-y-4">
            <AnimatedBlock delay={2}>
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="group glass rounded-xl px-5 py-4 flex items-center justify-between hover:border-purple-500/25 transition-all duration-200 mb-3"
                >
                  <span className="font-body text-white/40 text-sm">{s.label}</span>
                  <span className="font-display text-lg font-bold gradient-text">{s.value}</span>
                </div>
              ))}
            </AnimatedBlock>

            <AnimatedBlock delay={3}>
              <div className="glass rounded-xl p-5 border-purple-500/15 hover:border-purple-500/30 transition-all duration-200">
                <p className="font-body text-xs text-purple-300/60 uppercase tracking-wider mb-3">Currently focused on</p>
                <ul className="space-y-2">
                  {['React ecosystem', 'JavaScript fundamentals', 'Building real projects', 'Version control with Git'].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-white/60 font-body">
                      <span className="w-1 h-1 rounded-full bg-purple-400 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
