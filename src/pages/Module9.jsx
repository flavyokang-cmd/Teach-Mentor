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

import "./Module9.css";

function Module9() {
  const navigate = useNavigate();

  const lessons = [
    {
      title: "Building a Teaching Career",
      content: (
        <>
          <p>
            Becoming a good teacher is a continuous professional journey.
            Initial preparation provides a foundation, but effective
            teachers continue learning throughout their careers.
          </p>

          <p>
            Career development can involve professional training,
            mentorship, reflection, collaboration and practical classroom
            experience.
          </p>

          <div className="module-highlight">
            <strong>Key idea</strong>
            <span>
              A strong teaching career is built through continuous
              learning, professional responsibility and evidence of
              improvement.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Professional Development",
      content: (
        <>
          <p>
            Professional development allows teachers to strengthen
            existing abilities and acquire new knowledge.
          </p>

          <ul>
            <li>Attend relevant workshops and training.</li>
            <li>Learn from experienced teachers.</li>
            <li>Reflect on classroom experiences.</li>
            <li>Develop subject and technology skills.</li>
          </ul>
        </>
      ),
    },

    {
      title: "Planning Your Career Growth",
      content: (
        <>
          <p>
            Career growth becomes more effective when teachers set
            realistic goals and review their progress.
          </p>

          <div className="module-points">
            <div>
              <CheckCircle size={18} />
              Identify strengths
            </div>

            <div>
              <CheckCircle size={18} />
              Identify development needs
            </div>

            <div>
              <CheckCircle size={18} />
              Set professional goals
            </div>

            <div>
              <CheckCircle size={18} />
              Review progress
            </div>
          </div>
        </>
      ),
    },
  ];

  const questions = [
    {
      question:
        "A newly employed teacher receives feedback that classroom explanations are unclear. Which response demonstrates the strongest professional approach?",
      options: [
        "Reject the feedback because the teacher has already completed training",
        "Avoid teaching difficult topics in future lessons",
        "Reflect on the feedback, seek guidance, practise clearer explanations and evaluate improvement",
        "Blame students for not understanding the lessons",
      ],
      answer: 2,
      explanation:
        "Professional growth requires teachers to use constructive feedback to identify development needs and improve practice.",
    },

    {
      question:
        "Which career-development goal is most professionally useful?",
      options: [
        "Become better at teaching",
        "Never make a classroom mistake",
        "Over the next term, improve questioning techniques by planning and reviewing at least two higher-order questions in each major lesson",
        "Become the most popular teacher in the school",
      ],
      answer: 2,
      explanation:
        "A strong professional goal is specific enough to guide action and evaluate progress.",
    },

    {
      question:
        "Why is reflective practice valuable to a teacher's career development?",
      options: [
        "It allows teachers to avoid receiving feedback from others",
        "It helps teachers analyse their practice and identify specific areas for improvement",
        "It guarantees every lesson will be successful",
        "It replaces the need for professional development",
      ],
      answer: 1,
      explanation:
        "Reflection helps teachers examine what happened, why it happened and what could be improved in future practice.",
    },
  ];

  const [lesson, setLesson] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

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
            <span>MODULE 09</span>
            <h1>Building Your Teaching Career</h1>
            <p>
              Develop a professional growth mindset and prepare for a
              successful career in private education.
            </p>
          </div>

          <div className="module-status">
            <BookOpen size={18} />
            Module 9 of 10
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
                <span>MODULE 09 QUIZ</span>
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

                    <span className="option-text">{option}</span>

                    {submitted &&
                      index === currentQuestion.answer && (
                        <CheckCircle
                          className="answer-icon"
                          size={19}
                        />
                      )}

                    {submitted &&
                      selectedAnswer === String(index) &&
                      index !== currentQuestion.answer && (
                        <XCircle
                          className="answer-icon"
                          size={19}
                        />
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
              <span>Select the best answer before continuing.</span>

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

            <span>MODULE 09 RESULT</span>

            <h2>
              {score >= 2 ? "Excellent work!" : "Keep practising!"}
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
                Module 9 quiz passed successfully.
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

export default Module9;