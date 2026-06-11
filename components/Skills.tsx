<section id="skills" className="max-w-7xl mx-auto px-6 py-24"></section>
export default function Skills() {
  const skills = [
    { name: "Python", level: 90 },
    { name: "RAG & LLMs", level: 90 },
    { name: "FastAPI", level: 85 },
    { name: "Next.js", level: 80 },
    { name: "AWS", level: 75 },
    { name: "Databases", level: 80 },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-32">
      <h2 className="text-4xl font-bold mb-12">
        Technical Skills
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="bg-white/5 p-6 rounded-2xl border border-white/10"
          >
            <div className="flex justify-between mb-3">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>

            <div className="h-3 bg-white/10 rounded-full">
              <div
                className="h-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                style={{
                  width: `${skill.level}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}