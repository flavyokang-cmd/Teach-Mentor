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

import "./Module6.css";

function Module6() {
  const navigate = useNavigate();

  const lessons = [
    {
      title: "Understanding Student Assessment",
      content: (
        <>
          <p>
            Student assessment is the systematic process of collecting
            evidence about what learners know, understand and can do.
          </p>

          <p>
            Assessment should not simply be used to assign marks. A
            professional teacher uses assessment information to identify
            learning difficulties, improve instruction and support student
            progress.
          </p>

          <div className="module-highlight">
            <strong>Key idea</strong>
            <span>
              Good assessment provides useful evidence that helps both the
              teacher and learner make better decisions.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Formative and Summative Assessment",
      content: (
        <>
          <p>
            Formative assessment takes place during learning and provides
            information that can be used to improve learning before the
            teaching process is complete.
          </p>

          <p>
            Summative assessment evaluates learning after a period of
            instruction, such as at the end of a unit, term or course.
          </p>

          <ul>
            <li>Class questioning can provide formative evidence.</li>
            <li>Short exercises can reveal misconceptions.</li>
            <li>Projects can assess practical application.</li>
            <li>Final examinations can provide summative evidence.</li>
          </ul>
        </>
      ),
    },

    {
      title: "Using Assessment Results",
      content: (
        <>
          <p>
            Assessment becomes valuable when teachers use the results to
            make instructional decisions.
          </p>

          <div className="module-points">
            <div>
              <CheckCircle size={18} />
              Identify learning gaps
            </div>

            <div>
              <CheckCircle size={18} />
              Provide useful feedback
            </div>

            <div>
              <CheckCircle size={18} />
              Adjust teaching strategies
            </div>

            <div>
              <CheckCircle size={18} />
              Monitor learner progress
            </div>
          </div>
        </>
      ),
    },
  ];

  const questions = [
    {
      question:
        "A teacher gives students a short task halfway through a lesson, notices that many misunderstood a key concept, and changes the next activity to address the misunderstanding. What is the primary purpose of this assessment?",
      options: [
        "To produce a final examination grade",
        "To rank students permanently according to ability",
        "To provide evidence that can immediately improve instruction and learning",
        "To replace all future assessments in the subject",
      ],
      answer: 2,
      explanation:
        "This is formative assessment because the teacher uses evidence collected during learning to adjust instruction.",
    },

    {
      question:
        "Two students receive the same low score. Student A misunderstood the main concept, while Student B understood it but made several calculation errors. What does this demonstrate about assessment?",
      options: [
        "A numerical score always explains exactly why a learner struggled",
        "Teachers should ignore individual learner responses",
        "Assessment evidence should be interpreted rather than relying only on the total score",
        "Both students necessarily require exactly the same intervention",
      ],
      answer: 2,
      explanation:
        "The same score can result from different difficulties. Teachers should examine evidence behind the score before deciding how to support learners.",
    },

    {
      question:
        "Which feedback is most useful for improving a student's future performance?",
      options: [
        "Wrong. Try harder.",
        "Good work.",
        "Your conclusion identifies the main idea correctly; strengthen it by supporting it with evidence from the example.",
        "You scored 12 out of 20.",
      ],
      answer: 2,
      explanation:
        "Effective feedback identifies what was done well and gives a specific direction for improvement.",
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
            <span>MODULE 06</span>
            <h1>Student Assessment</h1>
            <p>
              Learn how to evaluate understanding, provide meaningful
              feedback and monitor learner progress.
            </p>
          </div>

          <div className="module-status">
            <BookOpen size={18} />
            Module 6 of 10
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
                <span>MODULE 06 QUIZ</span>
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

            <span>MODULE 06 RESULT</span>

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
                Module 6 quiz passed successfully.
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

export default Module6;