import { BookOpen, Clock, Play, Trophy } from "lucide-react";
import React from "react";

const QuizStart = () => {
  const rules = [
    "Each question has multiple choice answers",
    "You have 5 minutes to complete all questins",
    "Once you select an answer, you'll see the explaination",
    "You can navigate back to previous questions",
  ];
  return (
    <div className="max-w-3xl mx-auto ">
      <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
        {/* Quiz Information */}
        <div className=" p-4 flex flex-col justify-center items-center">
          <div className="bg-blue-200 rounded-full w-24 h-24 flex justify-center items-center mb-3">
            <BookOpen className="w-12 h-12 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold mb-3">React Knowledge Quiz</h2>
          <p className="text-xl font-sans">
            Test your Knowledge of React, Javascript, and web davelopment.
            Answer multiple choice quetions and how well you know the
            fundamental!
          </p>
        </div>

        {/* Box divs */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-blue-100 rounded-xl px-4 py-5 flex flex-col justify-center items-center">
            <BookOpen className="w-8 h-8 mb-2 text-blue-600" />
            <p className="text-blue-600 font-bold text-2xl">8</p>
            <p className="font-semibold text-2xl">Questions</p>
          </div>
          <div className="bg-purple-100 rounded-xl px-4 py-5 flex flex-col justify-center items-center">
            <Clock className="w-8 h-8 mb-2 text-purple-600" />
            <p className="text-purple-600 font-bold text-2xl">5:00</p>
            <p className="font-semibold text-2xl">Minutes</p>
          </div>
          <div className="bg-green-100 rounded-xl px-4 py-5 flex flex-col justify-center items-center">
            <Trophy className="w-8 h-8 mb-2 text-green-600" />
            <p className="text-green-600 font-bold text-2xl">100%</p>
            <p className="font-semibold text-2xl">Max Score</p>
          </div>
        </div>

        {/* Quiz Rules */}
        <div className="mt-6 mb-8 bg-neutral-50 rounded-2xl px-8 py-4">
          <p className="font-semibold text-2xl mb-4 text-gray-800">Quiz Rules</p>
          <ul className="flex flex-col space-y-3 text-gray-700 max-w-2xl mx-auto">
            {rules.map((rule, index) => {
              return (
                <li className="flex items-start">
                  <span className="w-6 h-6 shrink-0 bg-blue-100 text-blue-600 rounded-full flex justify-center items-center text-sm font-semibold mr-3 mt-0.5">
                    {index + 1}
                  </span>
                  <span>{rule}</span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* button */}
        <button className="inline-flex items-center space-x-3 py-4 px-8 bg-linear-to-r from-blue-500 to-purple-600 rounded-xl text-white hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg font font-semibold text-lg cursor-pointer">
            <Play size={24}/>
            <span>Start Quiz</span>
        </button>
      </div>
    </div>
  );
};

export default QuizStart;
