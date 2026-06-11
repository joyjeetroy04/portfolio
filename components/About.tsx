"use client";

import { motion } from "framer-motion";
<section id="about" className="max-w-7xl mx-auto px-6 py-24"></section>
export default function About() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="bg-white/5 border border-white/10 rounded-3xl p-10"
      >
        <span className="text-purple-400 font-medium">
          ABOUT ME
        </span>

        <h2 className="text-5xl font-bold mt-4 mb-6">
          Building AI Products That Solve Real Problems
        </h2>

        <p className="text-gray-400 text-lg leading-8">
          I'm Joyjeet Roy, a final-year MCA student and aspiring
          AI Engineer passionate about Retrieval-Augmented
          Generation, LLM applications, semantic search and
          full-stack development.

          <br />
          <br />

          My experience spans AI-powered assistants,
          knowledge retrieval systems, meeting intelligence
          platforms and analytics dashboards. I enjoy
          transforming complex ideas into scalable,
          user-focused products using modern technologies
          like FastAPI, Next.js, vector databases and cloud
          services.
        </p>
      </motion.div>
    </section>
  );
}