import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLinkedin, FiGithub, FiSend } from 'react-icons/fi';

const contacts = [
  {
    icon: FiMail,
    label: 'Email',
    value: '2025.tanays@isu.ac.in',
    href: 'mailto:2025.tanays@isu.ac.in',
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    value: 'tanay-shelar',
    href: 'https://www.linkedin.com/in/tanay-shelar-a96937384/',
  },
  {
    icon: FiGithub,
    label: 'GitHub',
    value: '2025tanays-ctrl',
    href: 'https://github.com/2025tanays-ctrl',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend — just a UI demo
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="relative py-28 px-6">
      {/* Decorative top line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent to-purple-500/40" />
      {/* Ambient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-purple-800/10 blur-[100px] pointer-events-none rounded-full" />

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
            <span className="text-purple-400 font-display text-xs font-semibold tracking-[0.3em] uppercase">04 / Contact</span>
            <div className="h-px flex-1 bg-purple-500/15" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Get in touch
          </h2>
          <p className="font-body text-white/40 mt-2 text-sm max-w-md">
            Have a question, want to collaborate, or just want to say hi? Drop a message.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-[1fr_1.4fr] gap-10">
          {/* Contact links */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {contacts.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 glass rounded-xl px-5 py-4 hover:border-purple-500/30 transition-all duration-200 hover:bg-purple-500/5"
              >
                <div className="w-10 h-10 rounded-lg bg-purple-500/15 flex items-center justify-center text-purple-400 group-hover:bg-purple-500/25 transition-colors duration-200">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="font-body text-xs text-white/30 uppercase tracking-wider mb-0.5">{label}</p>
                  <p className="font-body text-sm text-white/70 group-hover:text-white/90 transition-colors duration-200">
                    {value}
                  </p>
                </div>
                <span className="ml-auto text-white/20 group-hover:text-white/50 transition-colors text-lg">↗</span>
              </a>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-4">
              {/* Name */}
              <div>
                <label className="block font-body text-xs text-white/30 uppercase tracking-wider mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3 font-body text-sm text-white placeholder-white/25 focus:outline-none focus:border-purple-500/50 focus:bg-purple-500/5 transition-all duration-200"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block font-body text-xs text-white/30 uppercase tracking-wider mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  className="w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3 font-body text-sm text-white placeholder-white/25 focus:outline-none focus:border-purple-500/50 focus:bg-purple-500/5 transition-all duration-200"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block font-body text-xs text-white/30 uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="What's on your mind?"
                  required
                  rows={4}
                  className="w-full bg-white/4 border border-white/8 rounded-xl px-4 py-3 font-body text-sm text-white placeholder-white/25 focus:outline-none focus:border-purple-500/50 focus:bg-purple-500/5 transition-all duration-200 resize-none"
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3 rounded-xl font-body font-medium text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                  sent
                    ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                    : 'bg-purple-600 hover:bg-purple-500 text-white glow-purple hover:glow-purple-strong'
                }`}
              >
                {sent ? (
                  <>Message received ✓</>
                ) : (
                  <>
                    <FiSend size={14} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="max-w-5xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3"
      >
        <p className="font-body text-xs text-white/20">
          © 2025 Tanay Siddharth Shelar
        </p>
        <p className="font-body text-xs text-white/20">
          Built with React · Tailwind · Framer Motion
        </p>
      </motion.div>
    </section>
  );
}
