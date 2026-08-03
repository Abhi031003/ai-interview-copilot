function InterviewTypes() {
  const interviewTypes = [
    {
      title: "Technical Interview",
      description: "Practice DSA, algorithms, and coding questions.",
    },
    {
      title: "Behavioral Interview",
      description: "Prepare for HR and communication-based questions.",
    },
    {
      title: "System Design",
      description: "Design scalable systems like in real interviews.",
    },
    {
      title: "Resume Review",
      description: "Receive AI-powered suggestions for your resume.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <h2 className="text-4xl font-bold text-center">
        Choose Your Interview
      </h2>

      <div className="grid md:grid-cols-2 gap-8 mt-14">
        {interviewTypes.map((item) => (
          <div
            key={item.title}
            className="bg-slate-900 rounded-2xl p-8 border border-slate-800 hover:border-blue-500 transition cursor-pointer"
          >
            <h3 className="text-2xl font-semibold text-blue-500">
              {item.title}
            </h3>

            <p className="mt-4 text-slate-300">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default InterviewTypes;