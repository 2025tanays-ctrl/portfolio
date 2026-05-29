import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGit,
  FaGithub,
} from 'react-icons/fa';
import { SiTailwindcss } from 'react-icons/si';

const skills = [
  { name: 'HTML5',       icon: FaHtml5,       color: '#e34f26', glow: 'rgba(227,79,38,0.25)' },
  { name: 'CSS3',        icon: FaCss3Alt,      color: '#1572b6', glow: 'rgba(21,114,182,0.25)' },
  { name: 'JavaScript',  icon: FaJs,           color: '#f7df1e', glow: 'rgba(247,223,30,0.25)' },
  { name: 'React',       icon: FaReact,        color: '#61dafb', glow: 'rgba(97,218,251,0.25)' },
  { name: 'Tailwind',    icon: SiTailwindcss,  color: '#38bdf8', glow: 'rgba(56,189,248,0.25)' },
  { name: 'Git',         icon: FaGit,          color: '#f05032', glow: 'rgba(240,80,50,0.25)' },
  { name: 'GitHub',      icon: FaGithub,       color: '#e2e0f0', glow: 'rgba(226,224,240,0.2)' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" className="relative py-28 px-6">
      {/* Ambient */}
      <div className="absolute right-0 top-1/2 w-[400px] h-[400px] bg-purple-800/8 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="text-purple-400 font-display text-xs font-semibold tracking-[0.3em] uppercase">02 / Skills</span>
            <div className="h-px flex-1 bg-purple-500/15" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Tools I work with
          </h2>
          <p className="font-body text-white/40 mt-2 text-sm max-w-md">
            The technologies I've been learning and using to build projects.
          </p>
        </motion.div>

        {/* Skill grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
        >
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                variants={cardVariants}
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.2 },
                }}
                className="group relative glass rounded-2xl p-6 flex flex-col items-center gap-3 cursor-default hover:border-white/12 transition-all duration-200"
                style={{
                  '--skill-glow': skill.glow,
                }}
              >
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ boxShadow: `0 0 30px ${skill.glow}` }}
                />

                <Icon
                  size={36}
                  style={{ color: skill.color }}
                  className="relative z-10 transition-transform duration-200 group-hover:scale-110"
                />
                <span className="font-body text-sm text-white/60 group-hover:text-white/90 transition-colors duration-200 relative z-10">
                  {skill.name}
                </span>
              </motion.div>
            );
          })}

          {/* "More coming" card */}
          <motion.div
            variants={cardVariants}
            className="glass rounded-2xl p-6 flex flex-col items-center gap-3 border-dashed opacity-50"
          >
            <span className="text-2xl text-white/20 font-display font-bold">+</span>
            <span className="font-body text-xs text-white/25 text-center leading-snug">
              Learning more
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
