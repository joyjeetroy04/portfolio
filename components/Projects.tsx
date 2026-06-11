import ProjectCarousel from "./ProjectCarousel";

const projects = [
  {
    title: "AI Research Assistant",
    description:
      "Full-stack RAG platform supporting document uploads, semantic search, knowledge graphs, quiz generation and analytics dashboards.",
    images: [
      "/projects/rag/rag1.png",
      "/projects/rag/rag2.png",
      "/projects/rag/rag4.png",
      "/projects/rag/rag6.png",
      "/projects/rag/rag9.png",
    ],
    tech: ["Next.js", "FastAPI", "ChromaDB", "OpenRouter", "RAG"],
    github: "https://github.com/joyjeetroy04/rag-project",
  },

  {
    title: "Meeting Assistant",
    description:
      "AI-powered meeting companion that generates summaries, extracts action items and helps teams collaborate efficiently.",
    images: [
      "/projects/meeting/meeting.png",
      "/projects/meeting/meeting2.png",
      "/projects/meeting/meeting3.png",
      "/projects/meeting/meeting4.png",
    ],
    tech: ["Next.js", "FastAPI", "Python", "LLMs"],
    github: "https://github.com/joyjeetroy04/meetFit",
  },

  {
    title: "Golf Charity Platform",
    description:
      "Modern golf fundraising platform with user dashboards, donation workflows and event management features.",
    images: [
      "/projects/golf/golf.png",
      "/projects/golf/golf2.png",
      "/projects/golf/golf4.png",
      "/projects/golf/golf6.png",
      "/projects/golf/golf8.png",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind"],
    github:
      "https://github.com/joyjeetroy04/golf-charity-platform",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <h2 className="text-5xl font-bold mb-20">
        Featured Projects
      </h2>

      <div className="space-y-32">
        {projects.map((project, index) => (
          <div
            key={project.title}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            {index % 2 === 0 ? (
              <>
                <ProjectCarousel images={project.images} />

                <div>
                  <h3 className="text-4xl font-bold mb-4">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mb-8">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 rounded-full bg-purple-500/10 text-purple-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 transition"
                  >
                    View Source Code
                  </a>
                </div>
              </>
            ) : (
              <>
                <div>
                  <h3 className="text-4xl font-bold mb-4">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mb-8">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 rounded-full bg-purple-500/10 text-purple-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 transition"
                  >
                    View Source Code
                  </a>
                </div>

                <ProjectCarousel images={project.images} />
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}