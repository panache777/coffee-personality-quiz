"use client";

import { useState } from "react";

type PersonalityType = "adventurer" | "minimalist" | "butterfly" | "indulgent";

interface Personality {
  name: string;
  tagline: string;
  coffee: string;
}

interface Question {
  question: string;
  answers: { text: string; type: PersonalityType }[];
}

const personalities: Record<PersonalityType, Personality> = {
  adventurer: {
    name: "Bold Adventurer",
    tagline: "You live for intensity",
    coffee: "Double Espresso",
  },
  minimalist: {
    name: "Zen Minimalist",
    tagline: "Simple. Clean. Perfect.",
    coffee: "Black Coffee, Single Origin",
  },
  butterfly: {
    name: "Social Butterfly",
    tagline: "Coffee is better with company",
    coffee: "Cappuccino",
  },
  indulgent: {
    name: "Indulgent Treat",
    tagline: "Coffee is dessert",
    coffee: "Mocha with Whip",
  },
};

const questions: Question[] = [
  {
    question: "It's Saturday morning. What's your ideal wake-up scenario?",
    answers: [
      { text: "Already awake at 5am for a sunrise hike", type: "adventurer" },
      { text: "Slowly sipping coffee in complete silence", type: "minimalist" },
      { text: "Brunch plans with friends at 11", type: "butterfly" },
      { text: "Sleeping in, then breakfast in bed", type: "indulgent" },
    ],
  },
  {
    question: "Pick a vacation destination:",
    answers: [
      { text: "Climbing Machu Picchu", type: "adventurer" },
      { text: "A quiet cabin in the woods", type: "minimalist" },
      { text: "Barcelona with a group tour", type: "butterfly" },
      { text: "All-inclusive resort with spa", type: "indulgent" },
    ],
  },
  {
    question: "Your perfect Friday night looks like:",
    answers: [
      { text: "Trying that new extreme sport I found", type: "adventurer" },
      { text: "Reading a book with tea", type: "minimalist" },
      { text: "House party or bar hopping", type: "butterfly" },
      { text: "Movie marathon with fancy snacks", type: "indulgent" },
    ],
  },
  {
    question: "Choose a dessert:",
    answers: [
      { text: "Dark chocolate with chili", type: "adventurer" },
      { text: "A single perfect macaron", type: "minimalist" },
      { text: "Sharing platter for the table", type: "butterfly" },
      { text: "Triple chocolate lava cake", type: "indulgent" },
    ],
  },
  {
    question: "Your work style is best described as:",
    answers: [
      { text: "Fast-paced with big challenges", type: "adventurer" },
      { text: "Focused and distraction-free", type: "minimalist" },
      { text: "Collaborative team projects", type: "butterfly" },
      { text: "Comfortable with plenty of breaks", type: "indulgent" },
    ],
  },
  {
    question: "What's your relationship with your phone?",
    answers: [
      { text: "It's for planning my next adventure", type: "adventurer" },
      { text: "Minimal apps, minimal notifications", type: "minimalist" },
      { text: "Group chats are my lifeline", type: "butterfly" },
      { text: "Scrolling is self-care", type: "indulgent" },
    ],
  },
];

type QuizState = "start" | "question" | "result";

export default function Home() {
  const [quizState, setQuizState] = useState<QuizState>("start");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<PersonalityType, number>>({
    adventurer: 0,
    minimalist: 0,
    butterfly: 0,
    indulgent: 0,
  });

  const handleStart = () => {
    setQuizState("question");
    setCurrentQuestion(0);
    setScores({
      adventurer: 0,
      minimalist: 0,
      butterfly: 0,
      indulgent: 0,
    });
  };

  const handleAnswer = (type: PersonalityType) => {
    const newScores = { ...scores, [type]: scores[type] + 1 };
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizState("result");
    }
  };

  const getResult = (): PersonalityType => {
    const types: PersonalityType[] = ["adventurer", "minimalist", "butterfly", "indulgent"];
    let maxScore = 0;
    let result: PersonalityType = "adventurer";

    for (const type of types) {
      if (scores[type] > maxScore) {
        maxScore = scores[type];
        result = type;
      }
    }

    return result;
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {quizState === "start" && (
          <div className="text-center space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#ff6b6b] to-[#feca57] bg-clip-text text-transparent">
              What&apos;s Your Coffee Personality?
            </h1>
            <p className="text-xl text-gray-400">
              Answer 6 questions to discover your perfect brew
            </p>
            <button
              onClick={handleStart}
              className="px-8 py-4 text-xl font-bold rounded-full bg-gradient-to-r from-[#ff6b6b] to-[#feca57] text-black hover:scale-105 hover:shadow-[0_0_30px_rgba(255,107,107,0.5)] transition-all duration-300"
            >
              Start Quiz
            </button>
          </div>
        )}

        {quizState === "question" && (
          <div className="space-y-8">
            <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#ff6b6b] to-[#feca57] transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-sm text-gray-500 text-center">
              Question {currentQuestion + 1} of {questions.length}
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-center">
              {questions[currentQuestion].question}
            </h2>
            <div className="space-y-4">
              {questions[currentQuestion].answers.map((answer, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(answer.type)}
                  className="w-full p-4 text-left text-lg rounded-xl border border-gray-700 bg-gray-900/50 hover:border-[#ff6b6b] hover:bg-gray-800 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(255,107,107,0.2)] transition-all duration-300"
                >
                  {answer.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {quizState === "result" && (
          <div className="text-center space-y-8">
            <p className="text-gray-400 text-lg">Your coffee personality is...</p>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#ff6b6b] to-[#feca57] bg-clip-text text-transparent">
              {personalities[getResult()].name}
            </h2>
            <p className="text-2xl text-gray-300 italic">
              &ldquo;{personalities[getResult()].tagline}&rdquo;
            </p>
            <div className="p-6 rounded-2xl border border-gray-700 bg-gray-900/50">
              <p className="text-gray-400 mb-2">Your perfect coffee:</p>
              <p className="text-3xl font-bold text-white">
                {personalities[getResult()].coffee}
              </p>
            </div>
            <button
              onClick={handleStart}
              className="px-8 py-4 text-xl font-bold rounded-full border-2 border-[#ff6b6b] text-[#ff6b6b] hover:bg-[#ff6b6b] hover:text-black hover:scale-105 hover:shadow-[0_0_30px_rgba(255,107,107,0.5)] transition-all duration-300"
            >
              Retake Quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
