import React from "react";
import QuizStart from "./QuizStart";
import ProgressBar from "./ProgressBar";
import Questions from "./Questions";
import Results from "./Results";

const Quiz = () => {
  return (
    <>
      <Results/>
      <Questions/>
      <ProgressBar/>
      <QuizStart />
      <div>Quiz</div>
    </>
  );
};

export default Quiz;
