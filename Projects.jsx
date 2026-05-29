import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { useRef } from 'react';
import { useInView } from 'framer-motion';

const projects = [
  {
    title: 'Markdown Previewer',
    description:
      'A responsive markdown editor and preview application that converts markdown syntax into formatted content in real time. Write on one side, see the result instantly on the other.',
    stack: ['React', 'JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/2025tanays-ctrl/markdown-previewer',
    accent: 'from-violet-600/20 to-purple-800/10',
    num: '01',
  },
  {
    title: 'Sudoku Validator',
    description:
      'A web-based Sudoku validation tool that checks puzzle inputs and verifies whether a Sudoku board follows all valid game rules — rows, columns, and 3×3 grids.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/2025tanays-ctrl/sudoku_validator',
    accent: 'from-indigo-600/20 to-blue-900/10',
    num: '02',
  },
  {
    title: 'Pattern Printer',
    description:
      'A collection of pattern generation programs written in C to strengthen logical thinking and problem-solving skills. Pyramids, diamonds, and number grids built from scratch.',
    stack: ['C', 'Logic Building'],
    github: 'https://github.com/2025tanays-ctrl/c-case-study-pattern-printer',
    accent: 'from-purple-800/20 to-fuchsia-900/10',
    num: '03',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

function ProjectCard({ project }) {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="group relative glass rounded-2xl overflow-hidden hover:border-purple-500/30 hover:glow-purple transition-all duration-300"
    >
      {/* Top gradient bar */}
      <div className={`h-px w-full bg-gradient-to-r ${project.accent.replace('/20', '/60').replace('/10', '/30')}`} />

      {/* Card image placeholder */}
      <div className={`relative h-44 bg-gradient-to-br ${project.accent} flex items-center justify-center overflow-hidden`}>
        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'linear-gradient(rgba(139,92,246,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.15) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <span className="font-display text-7xl font-extrabold text-white/5 select-none absolute right-6 bottom-2">
          {project.num}
        </span>
        <span className="font-display text-white/20 text-sm tracking-widest uppercase relative z-10">
          {project.title.split(' ')[0]}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:gradient-text transition-all duration-200">
          {project.title}
        </h3>
        <p className="font-body text-white/45 text-sm leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Stack badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md text-xs font-body font-medium bg-purple-500/10 text-purple-300/80 border border-purple-500/20"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* GitHub link */}
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-body text-white/50 hover:text-white border border-white/10 hover:border-white/25 px-4 py-2 rounded-full transition-all duration-200 hover:bg-white/5"
        >
          <FaGithub size={14} />
          View on GitHub
        </a>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="projects" className="relative py-28 px-6">
      {/* Ambient */}
      <div className="absolute left-0 top-1/2 w-[350px] h-[350px] bg-purple-900/15 blur-[100px] pointer-events-none rounded-full" />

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
            <span className="text-purple-400 font-display text-xs font-semibold tracking-[0.3em] uppercase">03 / Projects</span>
            <div className="h-px flex-1 bg-purple-500/15" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Things I've built
          </h2>
          <p className="font-body text-white/40 mt-2 text-sm max-w-md">
            A handful of projects I've shipped while learning — each one solving a real problem or sharpening a specific skill.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 text-center"
        >
          <a
            href="https://github.com/2025tanays-ctrl"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-sm text-white/35 hover:text-white/70 transition-colors duration-200"
          >
            <FaGithub size={15} />
            See all repositories on GitHub →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
