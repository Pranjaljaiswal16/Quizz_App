import { useState } from "react";
import "./App.css";
import QuestionList from "./QuestionList";

const App = () => {
  const questions = [
    {
      question: "What Is React Js?",
      options: ["CSS Framwork", "React Js Framework", "Library", "Testing"],
      answer: "Library",
    },

    {
      question: "What Is 2 + 2 ?",
      options: ["2", " 6", "4", "12"],
      answer: "4",
    },
  ];

  const [currentQuestionIndex, setcurrentQuestionIndex] = useState(0);

  const [currentAnswer, setCurrentAnswer] = useState(null);

  const handelClick = (option) => {
    setCurrentAnswer(option);
  };

  const handelNextbtn = () => {
    setcurrentQuestionIndex(currentQuestionIndex + 1);
    setCurrentAnswer(null);
  };

  return (
    <div>
      {currentQuestionIndex < questions.length ? (
        <div>
          <QuestionList
            question={questions[currentQuestionIndex].question}
            option={questions[currentQuestionIndex].options}
            handelClick={handelClick}
            currentAnswer={currentAnswer}
          />

          <button
            disabled={currentAnswer == null}
            className={currentAnswer == null ? "button-disable" : "button"}
            onClick={handelNextbtn}
          >
            Next Question
          </button>
        </div>
      ) : (
        "Game Is Ends"
      )}
    </div>
  );
};

export default App;
