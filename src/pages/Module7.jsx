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

import "./Module7.css";

function Module7() {
  const navigate = useNavigate();

  const lessons = [
    {
      title: "Professional Communication",
      content: (
        <>
          <p>
            Communication is central to effective teaching. Teachers
            communicate instructions, expectations, feedback and ideas
            every day.
          </p>

          <p>
            Professional communication should be clear, respectful,
            purposeful and appropriate for the learner's age and context.
          </p>

          <div className="module-highlight">
            <strong>Key idea</strong>
            <span>
              Effective communication is not only about speaking clearly;
              it also requires listening and interpreting responses.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Listening and Questioning",
      content: (
        <>
          <p>
            Teachers should listen carefully to students rather than
            assuming that silence means understanding.
          </p>

          <ul>
            <li>Ask questions that reveal reasoning.</li>
            <li>Give learners enough time to respond.</li>
            <li>Clarify unclear answers respectfully.</li>
            <li>Encourage students to explain their thinking.</li>
          </ul>
        </>
      ),
    },

    {
      title: "Communication with Parents and Colleagues",
      content: (
        <>
          <p>
            Teachers also communicate with parents, guardians,
            administrators and fellow teachers.
          </p>

          <div className="module-points">
            <div>
              <CheckCircle size={18} />
              Be respectful
            </div>

            <div>
              <CheckCircle size={18} />
              Protect confidentiality
            </div>

            <div>
              <CheckCircle size={18} />
              Use evidence
            </div>

            <div>
              <CheckCircle size={18} />
              Remain professional
            </div>
          </div>
        </>
      ),
    },
  ];

  const questions = [
    {
      question:
        "A student gives an incorrect answer and appears hesitant to speak again. Which teacher response best supports both communication and learning?",
      options: [
        "Immediately tell the student that the answer is wrong and move on",
        "Ignore the student completely so others can answer",
        "Acknowledge the attempt, ask the student to explain their thinking, and guide the class toward the correct reasoning",
        "Ask another student to make fun of the mistake so everyone remembers it",
      ],
      answer: 2,
      explanation:
        "A respectful response keeps the learner engaged while allowing the teacher to diagnose the student's reasoning.",
    },

    {
      question:
        "During a meeting, a parent makes an inaccurate claim about a student's performance. What should the teacher do first?",
      options: [
        "Argue immediately and insist that the parent is wrong",
        "Listen carefully, remain respectful, and refer to relevant evidence before responding",
        "Discuss another student's performance to prove the parent's misunderstanding",
        "End the meeting without allowing the parent to explain",
      ],
      answer: 1,
      explanation:
        "Professional communication requires listening, respect, evidence and confidentiality.",
    },

    {
      question:
        "Why can asking students to explain how they reached an answer be more informative than simply asking whether their answer is correct?",
      options: [
        "It increases the amount of teacher talking",
        "It reveals the reasoning process and possible misconceptions",
        "It guarantees every student will obtain the same answer",
        "It eliminates the need for further assessment",
      ],
      answer: 1,
      explanation:
        "Explanations provide evidence about the learner's thinking and can reveal misconceptions hidden by a simple correct/incorrect response.",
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
            <span>MODULE 07</span>
            <h1>Communication Skills</h1>
            <p>
              Develop professional communication skills for students,
              parents, colleagues and school administration.
            </p>
          </div>

          <div className="module-status">
            <BookOpen size={18} />
            Module 7 of 10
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
                <span>MODULE 07 QUIZ</span>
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

            <span>MODULE 07 RESULT</span>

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
                Module 7 quiz passed successfully.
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

export default Module7;