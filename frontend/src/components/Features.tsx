function Features() {
  const features = [
    {
      title: "Mock Interviews",
      description: "Practice real interview questions with AI.",
    },
    {
      title: "Resume Review",
      description: "Get instant feedback on your resume.",
    },
    {
      title: "Coding Challenges",
      description: "Solve DSA and coding problems in real time.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <h2 className="text-4xl font-bold text-center">
        Everything You Need
      </h2>

      <div className="grid md:grid-cols-3 gap-8 mt-14">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-blue-500 transition"
          >
            <h3 className="text-2xl font-semibold text-blue-500">
              {feature.title}
            </h3>

            <p className="mt-4 text-slate-300">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;