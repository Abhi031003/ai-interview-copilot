type HeroProps = {
  onStart: () => void;
};

function Hero({ onStart }: HeroProps) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <h1 className="text-6xl font-extrabold leading-tight">
        Ace Your Next
        <span className="text-blue-500"> Technical Interview</span>
      </h1>

      <p className="mt-8 text-xl text-slate-300 max-w-2xl">
        Practice coding interviews, behavioral questions, resume reviews,
        and system design with an AI-powered interview assistant.
      </p>

      <div className="mt-10 flex gap-4">
        <button
          onClick={onStart}
          className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold transition"
        >
          Start Interview
        </button>

        <button className="border border-slate-700 hover:border-blue-500 px-8 py-4 rounded-xl transition">
          Learn More
        </button>
      </div>
    </section>
  );
}

export default Hero;