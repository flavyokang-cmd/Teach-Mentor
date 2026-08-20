import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle,
  GraduationCap,
  PlayCircle,
  Trophy,
} from "lucide-react";

import "./Module4.css";

function Module4() {
  const navigate = useNavigate();

  const [lesson, setLesson] = useState(0);

  const [quizStarted, setQuizStarted] = useState(false);
  const [quizQuestion, setQuizQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [quizScore, setQuizScore] = useState(0);

  const [quizFinished, setQuizFinished] = useState(false);
  const [quizPassed, setQuizPassed] = useState(false);
  const [completed, setCompleted] = useState(false);

  /* =====================================================
     MODULE 4 LESSONS
  ===================================================== */

  const lessons = [
    {
      title: "Understanding Classroom Management",
      content: (
        <>
          <p>
            Classroom management is the process of creating and maintaining
            an organized, respectful and productive learning environment.
          </p>

          <p>
            For teachers in lay private schools, good classroom management
            helps learners remain focused while allowing the teacher to
            deliver lessons effectively.
          </p>

          <p>
            Classroom management is not simply about controlling learners.
            It is also about creating routines, setting expectations,
            encouraging participation and supporting learning.
          </p>

          <div className="lesson-highlight">
            <strong>Key idea</strong>

            <span>
              Good classroom management creates an environment where learners
              can learn safely, respectfully and effectively.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Creating Classroom Rules and Routines",
      content: (
        <>
          <p>
            Clear classroom rules help learners understand what is expected
            of them.
          </p>

          <p>
            Rules should be simple, realistic and communicated clearly.
            Teachers should also apply classroom rules consistently.
          </p>

          <ul>
            <li>Listen when someone is speaking.</li>
            <li>Respect teachers and other learners.</li>
            <li>Complete assigned activities.</li>
            <li>Keep the classroom organized.</li>
            <li>Ask permission when necessary.</li>
          </ul>

          <div className="lesson-highlight">
            <strong>Practical tip</strong>

            <span>
              Establish important routines early so learners know how the
              classroom operates.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Maintaining Discipline Respectfully",
      content: (
        <>
          <p>
            Discipline is an important part of classroom management, but it
            should be handled professionally and respectfully.
          </p>

          <p>
            When a learner breaks a classroom rule, the teacher should first
            understand what happened and respond calmly.
          </p>

          <ul>
            <li>Remain calm.</li>
            <li>Explain the problem clearly.</li>
            <li>Remind the learner about the rule.</li>
            <li>Give appropriate consequences when necessary.</li>
            <li>Encourage better behaviour in the future.</li>
          </ul>

          <div className="lesson-highlight">
            <strong>Remember</strong>

            <span>
              Discipline should correct behaviour while maintaining the
              learner's dignity and encouraging improvement.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Managing Different Types of Learners",
      content: (
        <>
          <p>
            A classroom may contain learners with different personalities,
            abilities, interests and learning needs.
          </p>

          <p>
            Some learners may participate actively, while others may need
            encouragement before they feel comfortable contributing.
          </p>

          <div className="lesson-points">
            <div>
              <CheckCircle size={18} />
              Encourage quiet learners
            </div>

            <div>
              <CheckCircle size={18} />
              Support learners who need help
            </div>

            <div>
              <CheckCircle size={18} />
              Challenge learners who progress quickly
            </div>

            <div>
              <CheckCircle size={18} />
              Treat learners fairly
            </div>

            <div>
              <CheckCircle size={18} />
              Avoid favouritism
            </div>

            <div>
              <CheckCircle size={18} />
              Respect individual differences
            </div>
          </div>

          <div className="lesson-highlight">
            <strong>Key idea</strong>

            <span>
              Effective classroom management recognizes that learners are
              different and may require different forms of support.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Handling Disruptive Behaviour",
      content: (
        <>
          <p>
            Disruptive behaviour can interrupt learning and affect other
            learners in the classroom.
          </p>

          <p>
            Teachers should deal with disruptions calmly rather than allowing
            frustration to control their response.
          </p>

          <ul>
            <li>Identify the cause of the behaviour.</li>
            <li>Remind the learner of the classroom expectation.</li>
            <li>Redirect the learner toward the activity.</li>
            <li>Speak privately when appropriate.</li>
            <li>Follow the school's disciplinary procedures.</li>
          </ul>

          <div className="lesson-highlight">
            <strong>Professional principle</strong>

            <span>
              Correct the behaviour without humiliating or insulting the
              learner.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Creating a Positive Learning Environment",
      content: (
        <>
          <p>
            Learners are more likely to participate when they feel respected,
            supported and comfortable asking questions.
          </p>

          <p>
            Teachers can create a positive environment by recognizing effort,
            encouraging questions and treating learners fairly.
          </p>

          <div className="lesson-points">
            <div>
              <CheckCircle size={18} />
              Encourage participation
            </div>

            <div>
              <CheckCircle size={18} />
              Praise genuine effort
            </div>

            <div>
              <CheckCircle size={18} />
              Listen to learners
            </div>

            <div>
              <CheckCircle size={18} />
              Encourage respectful teamwork
            </div>

            <div>
              <CheckCircle size={18} />
              Provide constructive feedback
            </div>

            <div>
              <CheckCircle size={18} />
              Maintain a welcoming environment
            </div>
          </div>
        </>
      ),
    },

    {
      title: "Managing Time and Classroom Activities",
      content: (
        <>
          <p>
            Time management helps teachers complete important parts of a
            lesson without rushing the final activities.
          </p>

          <p>
            Before the lesson begins, the teacher should estimate how much
            time will be needed for explanations, activities, questions and
            assessment.
          </p>

          <ul>
            <li>Start lessons on time.</li>
            <li>Explain activities clearly.</li>
            <li>Set reasonable time limits.</li>
            <li>Monitor learners during activities.</li>
            <li>Leave time for questions and assessment.</li>
            <li>Conclude the lesson properly.</li>
          </ul>

          <div className="lesson-highlight">
            <strong>Practical tip</strong>

            <span>
              A simple timetable for classroom activities can help the teacher
              stay organized and avoid spending too much time on one activity.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Practical Classroom Management in a Lay Private School",
      content: (
        <>
          <p>
            Imagine you are teaching a class in a lay private school. Several
            learners are talking while you are explaining an important topic.
          </p>

          <p>
            Instead of immediately becoming angry, remain calm, pause the
            lesson and remind the class of the agreed classroom expectations.
          </p>

          <p>
            You can then redirect the learners toward the activity and
            continue the lesson. If a particular behaviour continues, follow
            the school's established procedures.
          </p>

          <div className="lesson-highlight">
            <strong>Good classroom management sequence</strong>

            <span>
              Set expectations → Observe behaviour → Respond calmly → Redirect
              learners → Follow school procedures when necessary → Continue
              teaching.
            </span>
          </div>

          <div className="lesson-points">
            <div>
              <CheckCircle size={18} />
              Be calm
            </div>

            <div>
              <CheckCircle size={18} />
              Be consistent
            </div>

            <div>
              <CheckCircle size={18} />
              Be respectful
            </div>

            <div>
              <CheckCircle size={18} />
              Set clear expectations
            </div>

            <div>
              <CheckCircle size={18} />
              Manage time
            </div>

            <div>
              <CheckCircle size={18} />
              Protect learning time
            </div>
          </div>
        </>
      ),
    },
  ];

  /* =====================================================
     QUIZ QUESTIONS
  ===================================================== */

  const quizQuestions = [
    {
      question: "What is the main purpose of classroom management?",
      options: [
        "To create an organized and productive learning environment",
        "To punish learners",
        "To make learners afraid of the teacher",
        "To prevent learners from asking questions",
      ],
      correct:
        "To create an organized and productive learning environment",
    },

    {
      question: "Why are classroom rules important?",
      options: [
        "They help learners understand what is expected of them",
        "They prevent teachers from preparing lessons",
        "They make lessons unnecessary",
        "They allow teachers to ignore learners",
      ],
      correct:
        "They help learners understand what is expected of them",
    },

    {
      question: "How should a teacher normally respond to a discipline problem?",
      options: [
        "Calmly and professionally",
        "By insulting the learner",
        "By humiliating the learner",
        "By ignoring every problem",
      ],
      correct: "Calmly and professionally",
    },

    {
      question: "Why should teachers recognize individual differences among learners?",
      options: [
        "Learners may have different abilities and learning needs",
        "All learners learn exactly the same way",
        "It allows teachers to avoid teaching",
        "It removes the need for classroom rules",
      ],
      correct:
        "Learners may have different abilities and learning needs",
    },

    {
      question: "What is a good way to handle disruptive behaviour?",
      options: [
        "Redirect the learner and remind them of classroom expectations",
        "Humiliate the learner",
        "Ignore every disruption",
        "Stop teaching permanently",
      ],
      correct:
        "Redirect the learner and remind them of classroom expectations",
    },

    {
      question: "What helps create a positive learning environment?",
      options: [
        "Respect, encouragement and constructive feedback",
        "Fear and humiliation",
        "Ignoring learners",
        "Favouritism",
      ],
      correct:
        "Respect, encouragement and constructive feedback",
    },

    {
      question: "Why is time management important in the classroom?",
      options: [
        "It helps the teacher complete important lesson activities effectively",
        "It makes preparation unnecessary",
        "It prevents learners from participating",
        "It means the teacher should rush every activity",
      ],
      correct:
        "It helps the teacher complete important lesson activities effectively",
    },

    {
      question: "What should a teacher do when several learners are talking during an explanation?",
      options: [
        "Calmly remind them of expectations and redirect them to the lesson",
        "Immediately insult them",
        "End the lesson",
        "Ignore the entire class",
      ],
      correct:
        "Calmly remind them of expectations and redirect them to the lesson",
    },

    {
      question: "What should a teacher avoid when managing discipline?",
      options: [
        "Humiliating or insulting learners",
        "Explaining classroom expectations",
        "Remaining calm",
        "Following school procedures",
      ],
      correct:
        "Humiliating or insulting learners",
    },

    {
      question: "Which approach is most appropriate for a professional teacher?",
      options: [
        "Set clear expectations, remain consistent and support learning",
        "Use fear to control every learner",
        "Ignore classroom behaviour",
        "Allow every learner to do whatever they want",
      ],
      correct:
        "Set clear expectations, remain consistent and support learning",
    },
  ];

  const currentLesson = lessons[lesson];
  const currentQuestion = quizQuestions[quizQuestion];

  /* =====================================================
     START QUIZ
  ===================================================== */

  const startQuiz = () => {
    setQuizStarted(true);
    setQuizQuestion(0);
    setSelectedAnswer("");
    setQuizScore(0);
    setQuizFinished(false);
    setQuizPassed(false);
    setCompleted(false);
  };

  /* =====================================================
     SUBMIT QUIZ
  ===================================================== */

  const submitQuiz = () => {
    if (!selectedAnswer) return;

    const isCorrect =
      selectedAnswer === currentQuestion.correct;

    const newScore = isCorrect
      ? quizScore + 1
      : quizScore;

    setQuizScore(newScore);

    if (
      quizQuestion ===
      quizQuestions.length - 1
    ) {
      const percentage = Math.round(
        (newScore / quizQuestions.length) * 100
      );

      setQuizFinished(true);

      if (percentage >= 70) {
        setQuizPassed(true);
        setCompleted(true);
      } else {
        setQuizPassed(false);
        setCompleted(false);
      }

      return;
    }

    setQuizQuestion(quizQuestion + 1);
    setSelectedAnswer("");
  };

  /* =====================================================
     RETRY QUIZ
  ===================================================== */

  const retryQuiz = () => {
    setQuizStarted(true);
    setQuizQuestion(0);
    setSelectedAnswer("");
    setQuizScore(0);
    setQuizFinished(false);
    setQuizPassed(false);
    setCompleted(false);
  };

  /* =====================================================
     PAGE
  ===================================================== */

  return (
    <div className="module4-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="module4-header">

        <button
          className="module4-back"
          onClick={() => navigate("/training")}
        >
          <ArrowLeft size={18} />
          Back to Modules
        </button>

        <div className="module4-brand">

          <div className="module4-logo">
            <GraduationCap size={23} />
          </div>

          <div>
            <strong>TeachMentor</strong>

            <span>
              Teacher Preparation
            </span>
          </div>

        </div>

      </header>

      {/* =================================================
          MAIN
      ================================================= */}

      <main className="module4-main">

        {/* MODULE TITLE */}

        <div className="module4-title">

          <div>

            <span>
              MODULE 04
            </span>

            <h1>
              Classroom Management
            </h1>

            <p>
              Learn how to create an organized, respectful and productive
              classroom environment in a lay private school.
            </p>

          </div>

          <div className="module4-status">

            <BookOpen size={18} />

            Module 4 of 10

          </div>

        </div>

        {/* =================================================
            PROGRESS
        ================================================= */}

        {!quizStarted && !completed && (

          <div className="module4-progress">

            <div className="module4-progress-header">

              <span>
                Lesson {lesson + 1} of {lessons.length}
              </span>

              <strong>
                {Math.round(
                  ((lesson + 1) /
                    lessons.length) *
                    100
                )}
                %
              </strong>

            </div>

            <div className="module4-progress-bar">

              <div
                style={{
                  width: `${
                    ((lesson + 1) /
                      lessons.length) *
                    100
                  }%`,
                }}
              />

            </div>

          </div>

        )}

        {/* =================================================
            LESSON
        ================================================= */}

        {!quizStarted &&
          !completed && (

            <section className="lesson-card">

              <div className="lesson-number">

                {String(
                  lesson + 1
                ).padStart(2, "0")}

              </div>

              <div className="lesson-content">

                <span className="lesson-label">
                  LESSON
                </span>

                <h2>
                  {currentLesson.title}
                </h2>

                <div className="lesson-text">
                  {currentLesson.content}
                </div>

              </div>

              {/* NAVIGATION */}

              <div className="lesson-navigation">

                <button
                  className="lesson-previous"
                  disabled={lesson === 0}
                  onClick={() =>
                    setLesson(lesson - 1)
                  }
                >

                  <ArrowLeft size={16} />

                  Previous

                </button>

                {lesson <
                lessons.length - 1 ? (

                  <button
                    className="lesson-next"
                    onClick={() =>
                      setLesson(
                        lesson + 1
                      )
                    }
                  >

                    Next Lesson

                    <ArrowRight size={16} />

                  </button>

                ) : (

                  <button
                    className="lesson-next"
                    onClick={startQuiz}
                  >

                    Take Module 4 Quiz

                    <Trophy size={17} />

                  </button>

                )}

              </div>

            </section>

          )}

        {/* FINAL LESSON NOTE */}

        {!quizStarted &&
          !completed &&
          lesson ===
            lessons.length - 1 && (

            <div className="module4-note">

              <PlayCircle size={18} />

              You have completed all Module 4
              lessons. Take the quiz to test your
              knowledge.

            </div>

          )}

        {/* =================================================
            QUIZ
        ================================================= */}

        {quizStarted &&
          !quizFinished && (

            <section className="quiz-card">

              <div className="quiz-icon">

                <Trophy size={28} />

              </div>

              <span>
                MODULE 4 FINAL QUIZ
              </span>

              <div className="quiz-question-count">

                Question{" "}
                {quizQuestion + 1} of{" "}
                {quizQuestions.length}

              </div>

              <div className="quiz-progress">

                <div
                  style={{
                    width: `${
                      ((quizQuestion + 1) /
                        quizQuestions.length) *
                      100
                    }%`,
                  }}
                />

              </div>

              <h2>
                {currentQuestion.question}
              </h2>

              <div className="quiz-options">

                {currentQuestion.options.map(
                  (answer) => (

                    <button
                      key={answer}
                      className={
                        selectedAnswer === answer
                          ? "quiz-option selected"
                          : "quiz-option"
                      }
                      onClick={() =>
                        setSelectedAnswer(
                          answer
                        )
                      }
                    >

                      <span className="quiz-radio">

                        {selectedAnswer === answer
                          ? "✓"
                          : ""}

                      </span>

                      {answer}

                    </button>

                  )
                )}

              </div>

              <button
                className="quiz-submit"
                disabled={!selectedAnswer}
                onClick={submitQuiz}
              >

                {quizQuestion ===
                quizQuestions.length - 1
                  ? "Finish Quiz"
                  : "Next Question"}

                <ArrowRight size={17} />

              </button>

              <div className="quiz-pass-info">

                Pass mark:{" "}
                <strong>
                  70%
                </strong>

              </div>

            </section>

          )}

        {/* =================================================
            QUIZ FAILED
        ================================================= */}

        {quizFinished &&
          !quizPassed && (

            <section className="quiz-result failed">

              <div className="result-icon">
                ❌
              </div>

              <span>
                QUIZ NOT PASSED
              </span>

              <h2>
                Keep Learning 💪
              </h2>

              <p>

                You scored{" "}

                <strong>

                  {Math.round(
                    (quizScore /
                      quizQuestions.length) *
                      100
                  )}
                  %

                </strong>

              </p>

              <p>

                You need at least{" "}
                <strong>
                  70%
                </strong>{" "}
                to complete this module.

              </p>

              <div className="result-score">

                <div>

                  <strong>
                    {quizScore}
                  </strong>

                  <span>
                    Correct
                  </span>

                </div>

                <div>

                  <strong>
                    {quizQuestions.length}
                  </strong>

                  <span>
                    Questions
                  </span>

                </div>

                <div>

                  <strong>
                    70%
                  </strong>

                  <span>
                    Required
                  </span>

                </div>

              </div>

              <button
                className="quiz-submit"
                onClick={retryQuiz}
              >

                Review & Retry Quiz

                <ArrowRight size={17} />

              </button>

            </section>

          )}

        {/* =================================================
            COMPLETED
        ================================================= */}

        {completed &&
          quizPassed && (

            <section className="module-complete">

              <div className="complete-icon">

                <CheckCircle size={40} />

              </div>

              <span>
                MODULE 04 COMPLETED
              </span>

              <h2>
                Excellent work! 🎉
              </h2>

              <p>

                Congratulations! You have successfully
                completed Module 4: Classroom Management.

              </p>

              <div className="completion-score">

                <Trophy size={24} />

                <strong>

                  {Math.round(
                    (quizScore /
                      quizQuestions.length) *
                      100
                  )}
                  %

                </strong>

                <span>
                  Quiz Score
                </span>

              </div>

              <div className="completion-details">

                <div>

                  <strong>
                    04
                  </strong>

                  <span>
                    Module
                  </span>

                </div>

                <div>

                  <strong>
                    100%
                  </strong>

                  <span>
                    Progress
                  </span>

                </div>

                <div>

                  <strong>
                    Passed
                  </strong>

                  <span>
                    Status
                  </span>

                </div>

              </div>

              <button
                className="complete-button"
                onClick={() =>
                  navigate("/training")
                }
              >

                Return to Modules

                <ArrowRight size={17} />

              </button>

            </section>

          )}

      </main>

    </div>
  );
}

export default Module4;