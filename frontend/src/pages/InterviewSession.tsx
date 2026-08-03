import { useEffect, useState } from "react";

type InterviewSessionProps = {
  interviewType: string;
  onEnd: (
    answers: Record<number, string>,
    totalQuestions: number
  ) => void;
};

function InterviewSession({
  interviewType,
  onEnd,
}: InterviewSessionProps) {
  const questions = [
    "Tell me about yourself.",
    "Explain the four pillars of Object-Oriented Programming.",
    "What is the difference between Array and Linked List?",
    "What is React and why is it used?",
    "Describe a challenging project you've worked on.",
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState(600);

  useEffect(() => {
    if (timeLeft === 0) {
      onEnd(answers, questions.length);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, onEnd]);

  const progress =
    ((currentQuestion + 1) / questions.length) * 100;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="min-h-screen max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold text-blue-500">
        {interviewType}
      </h1>
      <div className="mt-6 text-2xl font-semibold text-red-400">
        {minutes.toString().padStart(2, "0")}:
        {seconds.toString().padStart(2, "0")}
      </div>
      <div className="w-full bg-slate-800 rounded-full h-3 mt-8">
        <div
          className="bg-blue-500 h-3 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="mt-2 text-slate-400">
        {Math.round(progress)}% Complete
      </p>

      <p className="mt-8 text-slate-400">
        Question {currentQuestion + 1} of {questions.length}
      </p>

      <div className="mt-6 bg-slate-900 border border-slate-800 rounded-xl p-8">
        <p className="text-2xl">
          {questions[currentQuestion]}
        </p>
      </div>

      <div className="mt-8">
        <textarea
          value={answers[currentQuestion] || ""}
          onChange={(e) => 
            setAnswers({
              ...answers,
              [currentQuestion]: e.target.value})
          }
          placeholder="Type your answer here..."
          className="w-full h-40 bg-slate-900 border border-slate-700 rounded-xl p-4 text-white resize-none focus:outline-none focus:border-blue-500"
        />

        <p className="text-slate-400 mt-2">
          Characters: {(answers[currentQuestion] || "").length}
        </p>
      </div>

      <div className="flex gap-4 mt-10">
        <button
          onClick={() => {
            setCurrentQuestion(currentQuestion - 1)
            ;
          }}
          disabled={currentQuestion === 0}
          className="bg-slate-700 hover:bg-slate-600 disabled:opacity-50 px-6 py-3 rounded-xl transition"
        >
          Previous
        </button>

        <button
          onClick={() => {
            setCurrentQuestion(currentQuestion + 1);
            ;
          }}
          disabled={currentQuestion === questions.length - 1}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 px-6 py-3 rounded-xl transition"
        >
          Next
        </button>
      </div>

      <button
        onClick={() => onEnd(answers, questions.length)}
        className="mt-10 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl transition"
      >
        End Interview
      </button>
    </div>
  );
}

export default InterviewSession;