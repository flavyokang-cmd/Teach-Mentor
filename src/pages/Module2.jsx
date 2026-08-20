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

import "./Module2.css";

function Module2() {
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
     MODULE 2 LESSONS
  ===================================================== */

  const lessons = [
    {
      title: "The Teacher as an Educator",
      content: (
        <>
          <p>
            A teacher in a lay private school has an important
            responsibility: helping learners acquire knowledge, develop
            useful skills and become more confident in their learning.
          </p>

          <p>
            Teaching is more than standing in front of a classroom and
            presenting information. A teacher guides learners, explains
            difficult concepts, provides practice and checks whether
            learners understand what has been taught.
          </p>

          <div className="lesson-highlight">
            <strong>Key idea</strong>

            <span>
              A professional teacher does not simply deliver lessons.
              The teacher helps learners understand, practise and improve.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Preparing for the School Day",
      content: (
        <>
          <p>
            Good teaching begins before the teacher enters the classroom.
            Preparation helps a teacher feel confident and makes lessons
            more organized.
          </p>

          <p>
            Before beginning the school day, a teacher should review the
            timetable, prepare teaching materials, know which subjects will
            be taught and identify the objectives of each lesson.
          </p>

          <ul>
            <li>Check your timetable.</li>
            <li>Prepare your teaching materials.</li>
            <li>Review the day's lessons.</li>
            <li>Know what learners should understand.</li>
            <li>Arrive at school on time.</li>
            <li>Prepare activities and exercises when necessary.</li>
          </ul>

          <div className="lesson-highlight">
            <strong>Remember</strong>

            <span>
              Preparation reduces confusion and helps you make better use of
              classroom time.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Lesson Preparation and Planning",
      content: (
        <>
          <p>
            Lesson planning helps a teacher organize what learners should
            learn and how the lesson will be delivered.
          </p>

          <p>
            A good lesson should have a clear objective. The teacher should
            know what learners are expected to understand or do by the end
            of the lesson.
          </p>

          <div className="lesson-points">

            <div>
              <CheckCircle size={18} />
              Define the lesson objective
            </div>

            <div>
              <CheckCircle size={18} />
              Select appropriate content
            </div>

            <div>
              <CheckCircle size={18} />
              Choose teaching methods
            </div>

            <div>
              <CheckCircle size={18} />
              Prepare learning materials
            </div>

            <div>
              <CheckCircle size={18} />
              Plan learner activities
            </div>

            <div>
              <CheckCircle size={18} />
              Prepare assessment questions
            </div>

          </div>

          <div className="lesson-highlight">
            <strong>Professional principle</strong>

            <span>
              A teacher who plans properly is more prepared to handle
              questions, difficulties and different learner abilities.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Teaching and Explaining Effectively",
      content: (
        <>
          <p>
            Knowing a subject is important, but knowing how to explain it is
            equally important.
          </p>

          <p>
            Teachers should use language that learners can understand. When
            a concept is difficult, the teacher can use examples, questions,
            demonstrations or practical activities.
          </p>

          <ul>
            <li>Speak clearly.</li>
            <li>Explain ideas step by step.</li>
            <li>Use examples from everyday life.</li>
            <li>Ask questions to check understanding.</li>
            <li>Give learners opportunities to practise.</li>
            <li>Repeat or explain concepts differently when necessary.</li>
          </ul>

          <div className="lesson-highlight">
            <strong>Key idea</strong>

            <span>
              If learners do not understand, the teacher should look for
              another way to explain the concept.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Monitoring Student Progress",
      content: (
        <>
          <p>
            A teacher should regularly check whether learners are
            understanding the lessons.
          </p>

          <p>
            Monitoring progress can be done through questions, exercises,
            classwork, homework, tests, discussions and observation.
          </p>

          <div className="lesson-points">

            <div>
              <CheckCircle size={18} />
              Ask questions
            </div>

            <div>
              <CheckCircle size={18} />
              Check classwork
            </div>

            <div>
              <CheckCircle size={18} />
              Review homework
            </div>

            <div>
              <CheckCircle size={18} />
              Give assessments
            </div>

            <div>
              <CheckCircle size={18} />
              Observe learner participation
            </div>

            <div>
              <CheckCircle size={18} />
              Provide feedback
            </div>

          </div>

          <div className="lesson-highlight">
            <strong>Remember</strong>

            <span>
              Assessment is not only about giving marks. It helps the
              teacher understand what learners know and what they still
              need to improve.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Classroom Discipline and Professional Conduct",
      content: (
        <>
          <p>
            Maintaining a productive classroom is one of the important
            responsibilities of a teacher.
          </p>

          <p>
            Discipline should be fair, consistent and respectful. Teachers
            should establish clear classroom expectations and communicate
            them to learners.
          </p>

          <ul>
            <li>Set clear classroom rules.</li>
            <li>Apply rules consistently.</li>
            <li>Remain calm when handling problems.</li>
            <li>Correct inappropriate behaviour respectfully.</li>
            <li>Avoid humiliating learners.</li>
            <li>Follow the school's disciplinary procedures.</li>
          </ul>

          <div className="lesson-highlight">
            <strong>Professional principle</strong>

            <span>
              Good classroom management creates an environment where
              learners can concentrate, participate and learn.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Working With Parents, Colleagues and Administration",
      content: (
        <>
          <p>
            Teachers are part of a larger school community. Successful
            teaching requires cooperation with parents, colleagues and
            school administrators.
          </p>

          <p>
            Communication should always remain respectful and professional.
            When there is a concern about a learner, the teacher should use
            the appropriate school procedures.
          </p>

          <ul>
            <li>Respect school administrators.</li>
            <li>Cooperate with fellow teachers.</li>
            <li>Communicate appropriately with parents.</li>
            <li>Share relevant learner concerns responsibly.</li>
            <li>Respect learner privacy.</li>
            <li>Follow school policies.</li>
          </ul>

          <div className="lesson-highlight">
            <strong>Remember</strong>

            <span>
              A strong relationship between teachers, parents and the school
              can support better learner development.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "The Professional Teacher in Practice",
      content: (
        <>
          <p>
            A professional teacher combines subject knowledge, teaching
            skills, responsibility and positive behaviour.
          </p>

          <p>
            Imagine that you are teaching in a lay private school and notice
            that several learners are struggling with the same topic.
            Instead of simply moving to the next lesson, you should identify
            the difficulty and find a better way to explain the concept.
          </p>

          <p>
            You might provide additional examples, organize a short
            practice activity, ask questions or give learners additional
            support.
          </p>

          <div className="lesson-highlight">
            <strong>Practical lesson</strong>

            <span>
              Professional teaching means observing what is happening in
              your classroom and adjusting your approach when learners need
              additional support.
            </span>
          </div>

          <div className="lesson-points">

            <div>
              <CheckCircle size={18} />
              Prepare
            </div>

            <div>
              <CheckCircle size={18} />
              Teach clearly
            </div>

            <div>
              <CheckCircle size={18} />
              Observe learners
            </div>

            <div>
              <CheckCircle size={18} />
              Assess progress
            </div>

            <div>
              <CheckCircle size={18} />
              Give feedback
            </div>

            <div>
              <CheckCircle size={18} />
              Improve your approach
            </div>

          </div>

          <p>
            These habits will help you become a more effective teacher in a
            lay private school.
          </p>
        </>
      ),
    },
  ];

  /* =====================================================
     QUIZ QUESTIONS
  ===================================================== */

  const quizQuestions = [
    {
      question:
        "What is one of the main responsibilities of a teacher?",
      options: [
        "Helping learners understand and develop",
        "Ignoring learners",
        "Avoiding lesson preparation",
        "Allowing learners to teach themselves",
      ],
      correct:
        "Helping learners understand and develop",
    },

    {
      question:
        "Why is preparation important before teaching?",
      options: [
        "It helps the teacher organize the lesson",
        "It allows the teacher to skip lessons",
        "It prevents learners from asking questions",
        "It removes the need for assessment",
      ],
      correct:
        "It helps the teacher organize the lesson",
    },

    {
      question:
        "What should a good lesson plan contain?",
      options: [
        "Clear objectives and appropriate learning activities",
        "Only the teacher's name",
        "No learning objectives",
        "Only homework",
      ],
      correct:
        "Clear objectives and appropriate learning activities",
    },

    {
      question:
        "What should a teacher do if learners do not understand a concept?",
      options: [
        "Try another explanation or teaching approach",
        "Ignore them",
        "Move immediately to another subject",
        "Tell them not to ask questions",
      ],
      correct:
        "Try another explanation or teaching approach",
    },

    {
      question:
        "Why should teachers monitor learner progress?",
      options: [
        "To identify what learners understand and what they need to improve",
        "Only to punish learners",
        "To avoid teaching",
        "To reduce classroom activities",
      ],
      correct:
        "To identify what learners understand and what they need to improve",
    },

    {
      question:
        "Which is an appropriate approach to classroom discipline?",
      options: [
        "Set clear rules and apply them fairly",
        "Humiliate learners",
        "Ignore all inappropriate behaviour",
        "Punish learners without explanation",
      ],
      correct:
        "Set clear rules and apply them fairly",
    },

    {
      question:
        "How should a teacher communicate with parents?",
      options: [
        "Respectfully and professionally",
        "Aggressively",
        "By sharing private information publicly",
        "By avoiding communication completely",
      ],
      correct:
        "Respectfully and professionally",
    },

    {
      question:
        "Who should a teacher cooperate with in a school?",
      options: [
        "Parents, colleagues and school administration",
        "Nobody",
        "Only learners",
        "Only the school director",
      ],
      correct:
        "Parents, colleagues and school administration",
    },

    {
      question:
        "What should a professional teacher do when learners are struggling?",
      options: [
        "Identify the difficulty and provide appropriate support",
        "Ignore the learners",
        "Stop teaching the subject",
        "Blame the learners",
      ],
      correct:
        "Identify the difficulty and provide appropriate support",
    },

    {
      question:
        "What makes a teacher professional?",
      options: [
        "Preparation, responsibility, teaching skills and positive conduct",
        "Arriving late regularly",
        "Ignoring school policies",
        "Refusing feedback",
      ],
      correct:
        "Preparation, responsibility, teaching skills and positive conduct",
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
     SUBMIT QUIZ ANSWER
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
     RETURN
  ===================================================== */

  return (
    <div className="module2-page">

      {/* HEADER */}

      <header className="module2-header">

        <button
          className="module2-back"
          onClick={() => navigate("/training")}
        >
          <ArrowLeft size={18} />
          Back to Modules
        </button>

        <div className="module2-brand">

          <div className="module2-logo">
            <GraduationCap size={23} />
          </div>

          <div>
            <strong>TeachMentor</strong>
            <span>Teacher Preparation</span>
          </div>

        </div>

      </header>

      {/* MAIN */}

      <main className="module2-main">

        {/* MODULE TITLE */}

        <div className="module2-title">

          <div>

            <span>
              MODULE 02
            </span>

            <h1>
              The Role and Responsibilities of a Teacher
            </h1>

            <p>
              Learn what is expected from a professional teacher
              working in a lay private school.
            </p>

          </div>

          <div className="module2-status">

            <BookOpen size={18} />

            Module 2 of 10

          </div>

        </div>

        {/* PROGRESS */}

        {!quizStarted && !completed && (

          <div className="module2-progress">

            <div className="module2-progress-header">

              <span>
                Lesson {lesson + 1} of {lessons.length}
              </span>

              <strong>
                {Math.round(
                  ((lesson + 1) / lessons.length) * 100
                )}
                %
              </strong>

            </div>

            <div className="module2-progress-bar">

              <div
                style={{
                  width: `${
                    ((lesson + 1) / lessons.length) * 100
                  }%`,
                }}
              />

            </div>

          </div>

        )}

        {/* LESSON */}

        {!quizStarted && !completed && (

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

              {lesson < lessons.length - 1 ? (

                <button
                  className="lesson-next"
                  onClick={() =>
                    setLesson(lesson + 1)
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

                  Take Module 2 Quiz

                  <Trophy size={17} />

                </button>

              )}

            </div>

          </section>

        )}

        {/* FINAL LESSON MESSAGE */}

        {!quizStarted &&
          !completed &&
          lesson === lessons.length - 1 && (

            <div className="module1-note">

              <PlayCircle size={18} />

              You have completed all Module 2 lessons.
              Take the quiz to test your knowledge.

            </div>

          )}

        {/* QUIZ */}

        {quizStarted && !quizFinished && (

          <section className="quiz-card">

            <div className="quiz-icon">

              <Trophy size={28} />

            </div>

            <span>
              MODULE 2 FINAL QUIZ
            </span>

            <div className="quiz-question-count">

              Question {quizQuestion + 1} of{" "}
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
                      setSelectedAnswer(answer)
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

              Pass mark: <strong>70%</strong>

            </div>

          </section>

        )}

        {/* QUIZ FAILED */}

        {quizFinished && !quizPassed && (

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
                  (quizScore / quizQuestions.length) * 100
                )}
                %
              </strong>

            </p>

            <p>

              You need at least{" "}
              <strong>70%</strong>{" "}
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

        {/* MODULE COMPLETED */}

        {completed && quizPassed && (

          <section className="module-complete">

            <div className="complete-icon">

              <CheckCircle size={40} />

            </div>

            <span>
              MODULE 02 COMPLETED
            </span>

            <h2>
              Excellent work! 🎉
            </h2>

            <p>

              Congratulations! You have successfully
              completed Module 2: The Role and
              Responsibilities of a Teacher.

            </p>

            <div className="completion-details">

              <div>

                <strong>
                  02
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

export default Module2;