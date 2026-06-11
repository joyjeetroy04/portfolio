export default function Stats() {
  const stats = [
    {
      value: "3+",
      label: "Major Projects",
    },
    {
      value: "1",
      label: "Industry Experience",
    },
    {
      value: "10+",
      label: "Technologies",
    },
    {
      value: "100+",
      label: "Hours of AI Development",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 -mt-16 relative z-20">
      <div className="grid md:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:border-purple-500/50 transition"
          >
            <h3 className="text-4xl font-bold text-purple-400">
              {stat.value}
            </h3>

            <p className="text-gray-400 mt-2">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}