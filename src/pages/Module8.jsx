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

import "./Module8.css";

function Module8() {
  const navigate = useNavigate();

  const lessons = [
    {
      title: "Understanding Professional Ethics",
      content: (
        <>
          <p>
            Professional ethics are principles that guide teachers in
            making responsible decisions and behaving appropriately in
            their professional roles.
          </p>

          <p>
            Ethical teaching requires fairness, honesty, respect,
            responsibility and protection of learners' dignity.
          </p>

          <div className="module-highlight">
            <strong>Key idea</strong>
            <span>
              A teacher's professional responsibility extends beyond
              delivering lessons; it includes protecting trust and
              treating learners fairly.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Fairness, Confidentiality and Boundaries",
      content: (
        <>
          <p>
            Teachers may have access to personal and academic information
            about learners. Such information should be handled carefully.
          </p>

          <ul>
            <li>Treat students consistently and fairly.</li>
            <li>Avoid favouritism.</li>
            <li>Protect confidential information.</li>
            <li>Maintain appropriate professional boundaries.</li>
          </ul>
        </>
      ),
    },

    {
      title: "Ethical Decision-Making",
      content: (
        <>
          <p>
            Difficult situations sometimes require teachers to balance
            competing responsibilities.
          </p>

          <div className="module-points">
            <div>
              <CheckCircle size={18} />
              Identify the problem
            </div>

            <div>
              <CheckCircle size={18} />
              Consider consequences
            </div>

            <div>
              <CheckCircle size={18} />
              Follow school policies
            </div>

            <div>
              <CheckCircle size={18} />
              Protect learner welfare
            </div>
          </div>
        </>
      ),
    },
  ];

  const questions = [
    {
      question:
        "A teacher discovers confidential information about a student's family situation. A colleague who has no educational reason to know asks about it. What is the most professional response?",
      options: [
        "Share the information because the colleague works at the same school",
        "Share only the most interesting details",
        "Protect the student's confidentiality and disclose information only when there is a legitimate professional reason and proper authority",
        "Post the information anonymously in a staff group",
      ],
      answer: 2,
      explanation:
        "Confidential information should be protected and shared only when there is a legitimate professional purpose and appropriate authorization.",
    },

    {
      question:
        "A teacher consistently gives additional opportunities to a favourite student while denying similar opportunities to others. Which ethical principle is most directly compromised?",
      options: [
        "Fairness and impartiality",
        "Lesson planning",
        "Classroom decoration",
        "Personal creativity",
      ],
      answer: 0,
      explanation:
        "Giving preferential treatment without a legitimate educational basis undermines fairness and impartiality.",
    },

    {
      question:
        "When facing an ethical dilemma that is not clearly addressed by personal opinion, what is the strongest first approach?",
      options: [
        "Choose whichever option benefits the teacher personally",
        "Ignore the issue until someone else notices",
        "Consider learner welfare, professional duties, school policies and the likely consequences before acting",
        "Ask students to decide what the teacher should do",
      ],
      answer: 2,
      explanation:
        "Ethical decisions should be guided by professional responsibilities, policies, learner welfare and consequences rather than personal convenience.",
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
            <span>MODULE 08</span>
            <h1>Professional Ethics</h1>
            <p>
              Understand fairness, confidentiality, professional conduct
              and ethical decision-making.
            </p>
          </div>

          <div className="module-status">
            <BookOpen size={18} />
            Module 8 of 10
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
                <span>MODULE 08 QUIZ</span>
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

            <span>MODULE 08 RESULT</span>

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
                Module 8 quiz passed successfully.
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

export default Module8;