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
  Award,
} from "lucide-react";

import "./Module10.css";

function Module10() {
  const navigate = useNavigate();

  const lessons = [
    {
      title: "Final Teacher Preparation",
      content: (
        <>
          <p>
            The final stage of teacher preparation is about bringing
            together professional knowledge, classroom skills, ethical
            conduct and a commitment to continuous learning.
          </p>

          <p>
            A prepared teacher should be able to plan lessons, communicate
            effectively, manage learners, assess understanding and behave
            professionally.
          </p>

          <div className="module-highlight">
            <strong>Final principle</strong>
            <span>
              Teacher preparation is not simply about knowing information.
              It is about being able to apply professional knowledge
              responsibly in real classroom situations.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "The Professional Teacher",
      content: (
        <>
          <p>
            Professional teaching combines several areas of competence.
            A teacher should continuously develop knowledge, practical
            skills and professional judgement.
          </p>

          <ul>
            <li>Plan meaningful learning experiences.</li>
            <li>Maintain a productive learning environment.</li>
            <li>Assess learners fairly.</li>
            <li>Communicate professionally.</li>
            <li>Reflect and continue learning.</li>
          </ul>
        </>
      ),
    },

    {
      title: "Preparing for the Classroom",
      content: (
        <>
          <p>
            Before entering a classroom, teachers should consider not
            only what they will teach but also how learners will
            experience the lesson.
          </p>

          <div className="module-points">
            <div>
              <CheckCircle size={18} />
              Know the lesson objective
            </div>

            <div>
              <CheckCircle size={18} />
              Prepare suitable activities
            </div>

            <div>
              <CheckCircle size={18} />
              Anticipate learner difficulties
            </div>

            <div>
              <CheckCircle size={18} />
              Prepare assessment evidence
            </div>
          </div>
        </>
      ),
    },

    {
      title: "Your Professional Commitment",
      content: (
        <>
          <p>
            Successful teaching requires responsibility, patience,
            fairness and willingness to improve.
          </p>

          <p>
            Completing this module marks the end of the training sequence,
            but professional learning should continue throughout your
            teaching career.
          </p>

          <div className="module-highlight">
            <strong>Congratulations</strong>
            <span>
              You have reached the final module of the TeachMentor Teacher
              Preparation Programme.
            </span>
          </div>
        </>
      ),
    },
  ];

  const questions = [
    {
      question:
        "A teacher can explain educational theories accurately but struggles to manage a real classroom, interpret learner responses and adapt lessons. What does this most strongly demonstrate?",
      options: [
        "The teacher has no need for further preparation",
        "Knowledge alone does not guarantee effective teaching; professional knowledge must be translated into practical competence",
        "Classroom management is unrelated to teacher preparation",
        "Educational theory should never be studied",
      ],
      answer: 1,
      explanation:
        "Effective teaching requires the integration of knowledge, practical skills, judgement and professional behaviour.",
    },

    {
      question:
        "A lesson is not progressing as expected because students are struggling with a prerequisite concept. What is the most professional response?",
      options: [
        "Continue exactly as planned regardless of evidence",
        "Blame the learners for not being prepared",
        "Use the evidence to adjust the lesson, address the prerequisite difficulty and then return to the intended objective",
        "Cancel all future lessons on the topic",
      ],
      answer: 2,
      explanation:
        "Professional teachers use evidence from learners to make informed adjustments while maintaining the overall learning purpose.",
    },

    {
      question:
        "Which combination best represents a professionally prepared teacher?",
      options: [
        "Strong subject knowledge without communication or assessment skills",
        "Strict discipline without learner engagement",
        "Subject knowledge, lesson planning, classroom management, assessment, communication, ethics and reflective practice",
        "Ability to memorise textbooks quickly",
      ],
      answer: 2,
      explanation:
        "Effective teacher preparation requires multiple connected areas of professional competence.",
    },

    {
      question:
        "Why should completion of teacher preparation be viewed as the beginning of professional growth rather than its end?",
      options: [
        "Because training has no practical value",
        "Because teachers should never rely on what they learned during training",
        "Because classroom contexts change and teachers need continuous reflection, learning and professional development",
        "Because teachers are expected to repeat the same lessons forever",
      ],
      answer: 2,
      explanation:
        "Teaching is a continuing professional practice. Reflection and development help teachers respond to changing learners, knowledge and educational contexts.",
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

  const passed = score >= 3;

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
            <span>MODULE 10</span>
            <h1>Final Teacher Preparation</h1>
            <p>
              Bring together the knowledge, skills and professional
              attitudes required for teaching in a lay private school.
            </p>
          </div>

          <div className="module-status">
            <Award size={18} />
            Final Module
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
              <span className="lesson-label">FINAL LESSON</span>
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
                  Start Final Quiz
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
                <span>FINAL MODULE QUIZ</span>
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
              <span>
                This is the final assessment. Choose carefully.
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
                    : "Complete Programme"}
                  <ArrowRight size={17} />
                </button>
              )}
            </div>
          </section>
        )}

        {completed && (
          <section className="result-card">
            <div className="result-icon">
              {passed ? (
                <Award size={42} />
              ) : (
                <XCircle size={42} />
              )}
            </div>

            <span>TEACHMENTOR PROGRAMME RESULT</span>

            <h2>
              {passed
                ? "Teacher Preparation Completed!"
                : "Almost There!"}
            </h2>

            <p>
              You scored {score} out of {questions.length} on the final
              assessment.
            </p>

            <div className="score-box">
              <strong>
                {Math.round((score / questions.length) * 100)}%
              </strong>

              <span>Final Score</span>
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

            {passed ? (
              <div className="passed">
                <Award size={19} />
                Congratulations! You have successfully completed the
                final teacher preparation assessment.
              </div>
            ) : (
              <div className="explanation incorrect-explanation">
                <XCircle size={20} />

                <div>
                  <strong>Final assessment not passed</strong>

                  <p>
                    Review the lessons and retry the final assessment.
                    You need at least 75% to pass.
                  </p>
                </div>
              </div>
            )}

            <div className="result-actions">
              <button
                className="secondary-button"
                onClick={restartQuiz}
              >
                <RotateCcw size={17} />
                Retry Final Quiz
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

export default Module10;