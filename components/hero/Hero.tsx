"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050505] text-white">
      {/* Background Glow */}
      <div className="absolute h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative z-10 text-center px-6">
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-sm uppercase tracking-[0.4em] text-emerald-400"
        >
          Welcome To My Portfolio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-extrabold md:text-8xl"
        >
          ANASWAR
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-6 text-xl text-zinc-400"
        >
          Cybersecurity Engineer • Ethical Hacker • Developer
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-10 flex justify-center gap-4"
        >
          <button className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-black transition hover:bg-emerald-400">
            View Projects
          </button>

          <button className="rounded-xl border border-zinc-700 px-6 py-3 font-semibold transition hover:border-emerald-400 hover:text-emerald-400">
            Contact Me
          </button>
        </motion.div>
      </div>
    </section>
  );
}