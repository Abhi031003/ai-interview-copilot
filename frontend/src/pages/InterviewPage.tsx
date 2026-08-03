import { useState } from "react";
import { useNavigate } from "react-router-dom";

import InterviewSession from "./InterviewSession";
import ResultsPage from "./ResultsPage";

function InterviewPage() {
  const navigate = useNavigate();

  const [selectedInterview, setSelectedInterview] = useState("");
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [interviewAnswers, setInterviewAnswers] = useState<Record<number, string>>({});
  const [totalQuestions, setTotalQuestions] = useState(0);

  const interviewTypes = [
    {
      title: "Technical Interview",
      description: "Practice coding, DSA, algorithms, and programming concepts.",
    },
    {
      title: "Behavioral Interview",
      description: "Answer HR questions and improve your communication skills.",
    },
    {
      title: "System Design",
      description: "Design scalable applications and prepare for senior-level interviews.",
    },
    {
      title: "Resume Review",
      description: "Get AI-powered feedback to improve your resume.",
    },
  ];

  if (interviewStarted) {
    return (
      <InterviewSession
        interviewType={selectedInterview}
        onEnd={(answers, totalQuestions) => {
          setInterviewAnswers(answers);
          setTotalQuestions(totalQuestions);
          setInterviewStarted(false);
          setShowResults(true);
        }}
      />
    );
  }

  if (showResults) {
    return (
      <ResultsPage
        interviewType={selectedInterview}
        totalQuestions={totalQuestions}
        answers={interviewAnswers}
        onRestart={() => {
          setShowResults(false);
          setSelectedInterview("");
          setInterviewAnswers({});
          setTotalQuestions(0);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold">Choose Your Interview</h1>

      <p className="mt-4 text-slate-300">
        Select the type of interview you'd like to practice.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mt-12">
        {interviewTypes.map((item) => (
          <div
            key={item.title}
            onClick={() => setSelectedInterview(item.title)}
            className={`rounded-xl p-6 cursor-pointer transition border ${
              selectedInterview === item.title
                ? "bg-blue-600 border-blue-500"
                : "bg-slate-900 border-slate-800 hover:border-blue-500"
            }`}
          >
            <h2 className="text-2xl font-semibold">{item.title}</h2>

            <p className="mt-3 text-slate-200">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {selectedInterview && (
        <div className="mt-10 bg-slate-900 border border-blue-500 rounded-xl p-6">
          <h2 className="text-2xl font-bold text-blue-400">
            You selected:
          </h2>

          <p className="text-xl mt-2">{selectedInterview}</p>

          <button
            onClick={() => setInterviewStarted(true)}
            className="mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl transition"
          >
            Start Selected Interview
          </button>
        </div>
      )}

      <button
        onClick={() => navigate("/")}
        className="mt-12 bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-xl transition"
      >
        ← Back to Home
      </button>
    </div>
  );
}

export default InterviewPage;