import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle,
  GraduationCap,
  Trophy,
  RotateCcw,
  XCircle,
} from "lucide-react";

import "./Module5.css";

function Module5() {
  const navigate = useNavigate();

  const [lesson, setLesson] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [completed, setCompleted] = useState(false);

  const lessons = [
    {
      title: "Understanding Teaching Methods",
      content: (
        <>
          <p>
            Teaching methods are the approaches a teacher uses to help
            learners understand, practise and apply knowledge.
          </p>

          <p>
            An effective teacher should not depend on only one method.
            The method selected should consider the lesson objective,
            learners' abilities, available resources and classroom
            situation.
          </p>

          <div className="module-highlight">
            <strong>Key idea</strong>
            <span>
              The best teaching method is the one that supports the
              learning objective and helps students participate actively.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Teacher-Centred and Learner-Centred Approaches",
      content: (
        <>
          <p>
            Teacher-centred approaches place the teacher at the centre
            of instruction, while learner-centred approaches encourage
            students to participate actively in constructing knowledge.
          </p>

          <ul>
            <li>Teacher explanation can introduce difficult concepts.</li>
            <li>Discussion can develop reasoning and communication.</li>
            <li>Group activities can encourage collaboration.</li>
            <li>Practical activities can connect theory to experience.</li>
          </ul>
        </>
      ),
    },

    {
      title: "Choosing the Right Method",
      content: (
        <>
          <p>
            A professional teacher considers the purpose of the lesson
            before selecting a teaching strategy.
          </p>

          <div className="module-points">
            <div>
              <CheckCircle size={18} />
              Learning objectives
            </div>

            <div>
              <CheckCircle size={18} />
              Learner characteristics
            </div>

            <div>
              <CheckCircle size={18} />
              Available resources
            </div>

            <div>
              <CheckCircle size={18} />
              Time available
            </div>
          </div>
        </>
      ),
    },
  ];

  const questions = [
    {
      question:
        "A teacher wants students to compare different solutions to a community problem, defend their reasoning and respond to classmates' arguments. Which approach is most appropriate?",
      options: [
        "A long lecture in which students only copy notes",
        "A structured discussion followed by collaborative problem-solving",
        "Memorisation of a definition followed by repetition",
        "Independent copying of the teacher's example without discussion",
      ],
      answer: 1,
      explanation:
        "A structured discussion and collaborative problem-solving encourage analysis, reasoning, communication and active participation.",
    },

    {
      question:
        "Which factor should have the greatest influence when a teacher chooses between two otherwise suitable teaching methods?",
      options: [
        "Which method requires the least preparation from the teacher",
        "Which method is currently popular on social media",
        "Which method best supports the intended learning objective",
        "Which method allows the teacher to speak for the longest time",
      ],
      answer: 2,
      explanation:
        "Teaching methods should primarily be selected according to what students are expected to learn and demonstrate.",
    },

    {
      question:
        "A teacher notices that students can repeat a scientific definition but cannot use the concept to solve a new problem. What change would most directly address this weakness?",
      options: [
        "Increase the amount of copying required",
        "Give students opportunities to apply the concept to realistic problems",
        "Ask students to memorise the definition several more times",
        "Reduce student participation during lessons",
      ],
      answer: 1,
      explanation:
        "Application activities help learners transfer knowledge from memorisation to meaningful problem-solving.",
    },
  ];

  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[questionIndex];

  const submitAnswer = () => {
    if (selectedAnswer === "") return;

    setSubmitted(true);

    if (Number(selectedAnswer) === currentQuestion.answer) {
      setScore((prev) => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedAnswer("");
      setSubmitted(false);
    } else {
      setCompleted(true);
    }
  };

  const restartQuiz = () => {
    setQuestionIndex(0);
    setScore(0);
    setSelectedAnswer("");
    setSubmitted(false);
    setCompleted(false);
  };

  return (
    <div className="module-page">

      <header className="module-header">
        <button
          className="module-back"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="module-brand">
          <div className="module-logo">
            <GraduationCap size={23} />
          </div>

          <div>
            <strong>TeachMentor</strong>
            <span>Teacher Preparation</span>
          </div>
        </div>
      </header>

      <main className="module-main">

        <div className="module-heading">
          <div>
            <span>MODULE 05</span>
            <h1>Teaching Methods</h1>
            <p>
              Explore practical approaches for helping learners
              understand, participate and apply knowledge.
            </p>
          </div>

          <div className="module-status">
            <BookOpen size={18} />
            Module 5 of 10
          </div>
        </div>

        {!quizStarted && !completed && (
          <div className="module-progress">
            <div>
              <span>
                Lesson {lesson + 1} of {lessons.length}
              </span>

              <strong>
                {Math.round(((lesson + 1) / lessons.length) * 100)}%
              </strong>
            </div>

            <div className="progress-track">
              <div
                style={{
                  width: `${((lesson + 1) / lessons.length) * 100}%`,
                }}
              />
            </div>
          </div>
        )}

        {!quizStarted && !completed && (
          <section className="lesson-card">

            <div className="lesson-number">
              {String(lesson + 1).padStart(2, "0")}
            </div>

            <div className="lesson-content">
              <span className="lesson-label">LESSON</span>

              <h2>{lessons[lesson].title}</h2>

              <div className="lesson-text">
                {lessons[lesson].content}
              </div>
            </div>

            <div className="lesson-navigation">

              <button
                className="previous-button"
                disabled={lesson === 0}
                onClick={() => setLesson((prev) => prev - 1)}
              >
                <ArrowLeft size={16} />
                Previous
              </button>

              {lesson < lessons.length - 1 ? (
                <button
                  className="next-button"
                  onClick={() => setLesson((prev) => prev + 1)}
                >
                  Next Lesson
                  <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  className="next-button"
                  onClick={() => setQuizStarted(true)}
                >
                  Take Difficult Quiz
                  <Trophy size={17} />
                </button>
              )}
            </div>
          </section>
        )}

        {quizStarted && !completed && (
          <section className="quiz-card">

            <div className="quiz-top">
              <div className="quiz-icon">
                <Trophy size={27} />
              </div>

              <div>
                <span>MODULE 05 QUIZ</span>
                <strong>
                  Question {questionIndex + 1} of {questions.length}
                </strong>
              </div>
            </div>

            <div className="quiz-question">
              <h2>{currentQuestion.question}</h2>
            </div>

            <div className="quiz-options">
              {currentQuestion.options.map((option, index) => {

                let className = "quiz-option";

                if (selectedAnswer === String(index)) {
                  className += " selected";
                }

                if (submitted && index === currentQuestion.answer) {
                  className += " correct";
                }

                if (
                  submitted &&
                  selectedAnswer === String(index) &&
                  index !== currentQuestion.answer
                ) {
                  className += " incorrect";
                }

                return (
                  <button
                    key={option}
                    className={className}
                    disabled={submitted}
                    onClick={() => setSelectedAnswer(String(index))}
                  >
                    <span className="option-letter">
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span className="option-text">
                      {option}
                    </span>

                    {submitted &&
                      index === currentQuestion.answer && (
                        <CheckCircle className="answer-icon" size={19} />
                      )}

                    {submitted &&
                      selectedAnswer === String(index) &&
                      index !== currentQuestion.answer && (
                        <XCircle className="answer-icon" size={19} />
                      )}
                  </button>
                );
              })}
            </div>

            {submitted && (
              <div
                className={
                  Number(selectedAnswer) === currentQuestion.answer
                    ? "explanation correct-explanation"
                    : "explanation incorrect-explanation"
                }
              >
                {Number(selectedAnswer) === currentQuestion.answer ? (
                  <CheckCircle size={20} />
                ) : (
                  <XCircle size={20} />
                )}

                <div>
                  <strong>
                    {Number(selectedAnswer) === currentQuestion.answer
                      ? "Correct answer"
                      : "Not quite"}
                  </strong>

                  <p>{currentQuestion.explanation}</p>
                </div>
              </div>
            )}

            <div className="quiz-footer">

              <span>
                Select the best answer before continuing.
              </span>

              {!submitted ? (
                <button
                  className="quiz-button"
                  disabled={selectedAnswer === ""}
                  onClick={submitAnswer}
                >
                  Submit Answer
                  <ArrowRight size={17} />
                </button>
              ) : (
                <button
                  className="quiz-button"
                  onClick={nextQuestion}
                >
                  {questionIndex < questions.length - 1
                    ? "Next Question"
                    : "Finish Quiz"}
                  <ArrowRight size={17} />
                </button>
              )}

            </div>
          </section>
        )}

        {completed && (
          <section className="result-card">

            <div className="result-icon">
              {score >= 2 ? (
                <CheckCircle size={42} />
              ) : (
                <XCircle size={42} />
              )}
            </div>

            <span>MODULE 05 RESULT</span>

            <h2>
              {score >= 2
                ? "Excellent work!"
                : "Keep practising!"}
            </h2>

            <p>
              You scored {score} out of {questions.length}.
            </p>

            <div className="score-box">
              <strong>
                {Math.round((score / questions.length) * 100)}%
              </strong>
              <span>Your Score</span>
            </div>

            <div className="result-stats">
              <div>
                <strong>{questions.length}</strong>
                <span>Questions</span>
              </div>

              <div>
                <strong>{score}</strong>
                <span>Correct</span>
              </div>

              <div>
                <strong>{questions.length - score}</strong>
                <span>Incorrect</span>
              </div>
            </div>

            {score >= 2 && (
              <div className="passed">
                <CheckCircle size={18} />
                Module 5 quiz passed successfully.
              </div>
            )}

            <div className="result-actions">
              <button
                className="secondary-button"
                onClick={restartQuiz}
              >
                <RotateCcw size={17} />
                Retry Quiz
              </button>

              <button
                className="primary-button"
                onClick={() => navigate("/dashboard")}
              >
                Return to Dashboard
                <ArrowRight size={17} />
              </button>
            </div>

          </section>
        )}

      </main>
    </div>
  );
}

export default Module5;