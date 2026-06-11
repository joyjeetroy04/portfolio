"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, FileText } from "lucide-react";
export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-40 left-20 h-72 w-72 bg-purple-600/20 blur-[120px]" />
        <div className="absolute bottom-20 right-20 h-96 w-96 bg-blue-600/20 blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
            ASPIRING AI ENGINEER
          </span>

          <h1 className="text-6xl md:text-8xl font-bold mt-6">
            Joyjeet <span className="text-purple-500">Roy</span>
          </h1>

          <p className="mt-6 text-gray-400 text-lg max-w-xl">
            Building AI-powered applications with RAG, LLMs, FastAPI &
            Modern Web Tech.
          </p>

          <div className="flex gap-4 mt-8">
  <a
  href="#projects"
  className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 transition"
>
  View Projects
</a>

  <a
  href="/resume.pdf"
  target="_blank"
  className="px-6 py-3 rounded-xl border border-purple-500 hover:bg-purple-500/10 transition"
>
  Download Resume
</a>
</div>

{/* Social Links */}
<div className="flex flex-wrap gap-6 mt-8 text-gray-300">
  <a
    href="https://github.com/joyjeetroy04"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-purple-400 transition"
  >
    GitHub
  </a>

  <a
    href="https://linkedin.com/in/joyjeetroy04"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-purple-400 transition"
  >
    LinkedIn
  </a>

  <a
    href="mailto:joyjeetroy04@gmail.com"
    className="hover:text-purple-400 transition"
  >
    Email
  </a>
</div>
        </motion.div>

        

        {/* Right Side */}
        <div className="flex justify-center">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-purple-500/30 blur-3xl" />

            {/* Floating Tech Tags */}

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
              className="absolute -top-6 -left-6 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10"
            >
              Python
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="absolute top-20 -right-10 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10"
            >
              RAG
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 5,
              }}
              className="absolute bottom-10 -left-8 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10"
            >
              FastAPI
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 3.5,
              }}
              className="absolute bottom-20 -right-10 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10"
            >
              AWS
            </motion.div>

            {/* Profile Image */}
            <div className="relative h-[450px] w-[350px] rounded-3xl overflow-hidden border border-purple-500/30 bg-white/5 backdrop-blur-xl shadow-[0_0_50px_rgba(168,85,247,0.25)]">
              <Image
                src="/profile.jpg"
                alt="Joyjeet Roy"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}