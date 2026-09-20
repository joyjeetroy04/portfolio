"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    date: "August 2026 - Present",
    role: "PE CX Multichannel Helpdesk",
    company: "Cognizant",
    details: [
      "Provide L1 technical support for Sprinklr, assisting with issue identification, troubleshooting, and resolution.",
      "Handle support requests through a multichannel helpdesk environment while maintaining customer-focused communication.",
      "Investigate issues, document cases, and escalate complex problems within established support workflows.",
    ],
  },
  {
    date: "May 2026 - June 2026",
    role: "Quality Assessment & Operations Associate",
    company: "Urban Company",
    details: [
      "Conducted quality assessments, operational audits, and partner performance evaluations to support service standards.",
      "Managed reporting, customer feedback analysis, and performance tracking using Excel and Google Sheets.",
    ],
  },
  {
    date: "June 2025 - July 2025",
    role: "Technology Intern",
    company: "366pi Technologies",
    details: [
      "Worked on Retrieval-Augmented Generation (RAG) workflows and backend integration using Python and Streamlit.",
      "Built semantic search systems using ChromaDB and vector embeddings.",
      "Contributed to context-aware question-answering functionality.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="max-w-7xl mx-auto px-6 py-32">
      <h2 className="text-5xl font-bold mb-20">
        Experience
      </h2>

      <div className="space-y-16">
        {experiences.map((exp) => (
          <motion.div
            key={`${exp.company}-${exp.role}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative border-l border-purple-500/30 pl-10"
          >
            <div className="absolute left-[-8.5px] top-1.5 h-4 w-4 rounded-full bg-purple-500 ring-4 ring-black" />

            <span className="text-purple-400 text-sm font-medium">
              {exp.date}
            </span>

            <h3 className="text-3xl font-bold mt-2">
              {exp.role}
            </h3>

            <p className="text-gray-400 mb-5">
              {exp.company}
            </p>

            <ul className="space-y-2 text-gray-300 list-disc list-inside">
              {exp.details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}