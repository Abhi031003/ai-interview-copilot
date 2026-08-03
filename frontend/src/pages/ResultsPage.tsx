type ResultsPageProps = {
  interviewType: string;
  totalQuestions: number;
  answers: Record<number, string>;
  onRestart: () => void;
};

function ResultsPage({
  interviewType,
  totalQuestions,
  answers,
  onRestart,
}: ResultsPageProps) {
  return (
    <div className="min-h-screen max-w-5xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold text-green-500">
        🎉 Interview Complete
      </h1>

      <div className="mt-10 bg-slate-900 rounded-xl p-8 border border-slate-800">
        <p className="text-xl">
          <span className="font-semibold">Interview Type:</span>{" "}
          {interviewType}
        </p>

        <p className="text-xl mt-3">
          <span className="font-semibold">Questions Answered:</span>{" "}
          {Object.keys(answers).length} / {totalQuestions}
        </p>
      </div>

      <h2 className="text-3xl font-bold mt-12">
        Your Answers
      </h2>

      <div className="mt-6 space-y-6">
        {Object.entries(answers).map(([index, answer]) => (
          <div
            key={index}
            className="bg-slate-900 border border-slate-800 rounded-xl p-6"
          >
            <h3 className="text-blue-400 font-semibold">
              Question {Number(index) + 1}
            </h3>

            <p className="mt-3 text-slate-300 whitespace-pre-wrap">
              {answer}
            </p>
          </div>
        ))}
      </div>

      <button
        onClick={onRestart}
        className="mt-12 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl transition"
      >
        Start New Interview
      </button>
    </div>
  );
}

export default ResultsPage;