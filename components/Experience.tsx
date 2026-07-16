"use client";

import { motion } from "framer-motion";
<section id="experience" className="max-w-7xl mx-auto px-6 py-24"></section>
const experiences = [
  {
    date: "June 2025 - July 2025",
    role: "AI Engineer Intern",
    company: "366pi Technologies",
    details: [
      "Worked on Retrieval-Augmented Generation (RAG) workflows.",
      "Built semantic search systems using ChromaDB and embeddings.",
      "Improved document Q&A functionality.",
      "Collaborated on scalable AI applications.",
    ],
  },

  {
    date: "01stMay 2026 - 30th June 2026",
    role: "Business Development Associate",
    company: "Urban Company",
    details: [
      "Managed customer and provider communication.",
      "Handled lead qualification and customer engagement.",
      "Worked on target-driven business operations.",
      "Coordinated issue resolution and stakeholder support.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-32">
      <h2 className="text-5xl font-bold mb-20">
        Experience
      </h2>

      <div className="space-y-16">
        {experiences.map((exp) => (
          <motion.div
            key={exp.role}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative border-l border-purple-500/30 pl-10"
          >
            <div className="absolute -left-2.25 top-0 h-4 w-4 rounded-full bg-purple-500" />

            <span className="text-purple-400">
              {exp.date}
            </span>

            <h3 className="text-3xl font-bold mt-2">
              {exp.role}
            </h3>

            <p className="text-gray-400 mb-5">
              {exp.company}
            </p>

            <ul className="space-y-2 text-gray-300">
              {exp.details.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}