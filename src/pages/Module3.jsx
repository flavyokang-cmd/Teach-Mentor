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

import "./Module3.css";

function Module3() {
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
     MODULE 3 LESSONS
  ===================================================== */

  const lessons = [
    {
      title: "Understanding Lesson Planning",
      content: (
        <>
          <p>
            Lesson planning is the process of deciding what learners should
            learn, how the teacher will teach it and how learning will be
            checked.
          </p>

          <p>
            For teachers working in lay private schools, proper preparation
            is important because it helps lessons remain organized and
            connected to the school's curriculum.
          </p>

          <p>
            A lesson plan also helps the teacher manage classroom time and
            prepare activities before entering the classroom.
          </p>

          <div className="lesson-highlight">
            <strong>Key idea</strong>

            <span>
              A good lesson plan gives the teacher a clear direction before
              the lesson begins.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Setting Clear Learning Objectives",
      content: (
        <>
          <p>
            Every lesson should have a clear objective. A learning objective
            describes what learners should be able to understand, explain or
            do by the end of the lesson.
          </p>

          <p>
            Objectives should be specific and connected to the topic being
            taught.
          </p>

          <ul>
            <li>Identify what learners should learn.</li>
            <li>Use clear and understandable language.</li>
            <li>Make the objective realistic for the lesson period.</li>
            <li>Make the objective measurable where possible.</li>
            <li>Connect the objective to learner activities.</li>
          </ul>

          <div className="lesson-highlight">
            <strong>Example</strong>

            <span>
              Instead of saying "Teach fractions", an objective could be:
              "By the end of the lesson, learners should be able to identify
              and solve simple fractions."
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Knowing Your Learners",
      content: (
        <>
          <p>
            Effective lesson planning begins with understanding the learners
            who will participate in the lesson.
          </p>

          <p>
            Learners may have different levels of knowledge, abilities,
            interests and learning needs. A teacher should consider these
            differences when preparing lessons.
          </p>

          <div className="lesson-points">
            <div>
              <CheckCircle size={18} />
              Consider learner age
            </div>

            <div>
              <CheckCircle size={18} />
              Consider previous knowledge
            </div>

            <div>
              <CheckCircle size={18} />
              Identify learning difficulties
            </div>

            <div>
              <CheckCircle size={18} />
              Consider different abilities
            </div>

            <div>
              <CheckCircle size={18} />
              Encourage participation
            </div>

            <div>
              <CheckCircle size={18} />
              Adapt activities when necessary
            </div>
          </div>

          <div className="lesson-highlight">
            <strong>Remember</strong>

            <span>
              A lesson should be designed for the learners, not simply copied
              from a textbook without considering their needs.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Selecting Lesson Content",
      content: (
        <>
          <p>
            A teacher should select content that is relevant to the lesson
            objective and appropriate for the learners' level.
          </p>

          <p>
            Too much information can make a lesson difficult to follow.
            Teachers should focus on the most important concepts and provide
            examples that help learners understand them.
          </p>

          <ul>
            <li>Identify the main concept.</li>
            <li>Select relevant information.</li>
            <li>Remove unnecessary information.</li>
            <li>Use appropriate examples.</li>
            <li>Connect new knowledge to previous lessons.</li>
            <li>Arrange information logically.</li>
          </ul>

          <div className="lesson-highlight">
            <strong>Professional principle</strong>

            <span>
              Good lesson content should be clear, relevant, organized and
              appropriate for the learners.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Choosing Teaching Methods",
      content: (
        <>
          <p>
            Different lessons may require different teaching approaches. A
            professional teacher should choose a method that matches the
            topic, objective and learners.
          </p>

          <p>
            Some useful approaches include explanation, demonstration,
            questioning, discussion, group activities, individual practice
            and practical exercises.
          </p>

          <div className="lesson-points">
            <div>
              <CheckCircle size={18} />
              Explanation
            </div>

            <div>
              <CheckCircle size={18} />
              Demonstration
            </div>

            <div>
              <CheckCircle size={18} />
              Questioning
            </div>

            <div>
              <CheckCircle size={18} />
              Discussion
            </div>

            <div>
              <CheckCircle size={18} />
              Group activities
            </div>

            <div>
              <CheckCircle size={18} />
              Individual practice
            </div>
          </div>

          <div className="lesson-highlight">
            <strong>Key idea</strong>

            <span>
              The best teaching method depends on what learners need to
              achieve during the lesson.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Preparing Teaching and Learning Materials",
      content: (
        <>
          <p>
            Teaching materials can make lessons easier to understand and
            more engaging.
          </p>

          <p>
            Depending on the subject and resources available in the school,
            a teacher may use textbooks, notebooks, pictures, charts,
            worksheets, real objects, a board or digital resources.
          </p>

          <ul>
            <li>Choose materials related to the lesson objective.</li>
            <li>Prepare materials before class.</li>
            <li>Make sure materials are suitable for learners.</li>
            <li>Use simple resources when necessary.</li>
            <li>Keep materials organized and accessible.</li>
          </ul>

          <div className="lesson-highlight">
            <strong>Remember</strong>

            <span>
              Effective teaching does not always require expensive
              equipment. A well-prepared teacher can use available resources
              creatively.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Structuring a Complete Lesson",
      content: (
        <>
          <p>
            A well-structured lesson normally has a beginning, a teaching
            and learning phase, and a conclusion.
          </p>

          <p>
            The beginning can introduce the topic and connect it to what
            learners already know. The main part presents and practises the
            new content. The conclusion checks understanding and summarizes
            the important points.
          </p>

          <div className="lesson-points">
            <div>
              <CheckCircle size={18} />
              Introduction
            </div>

            <div>
              <CheckCircle size={18} />
              Previous knowledge
            </div>

            <div>
              <CheckCircle size={18} />
              Presentation
            </div>

            <div>
              <CheckCircle size={18} />
              Learner activities
            </div>

            <div>
              <CheckCircle size={18} />
              Assessment
            </div>

            <div>
              <CheckCircle size={18} />
              Conclusion
            </div>
          </div>

          <div className="lesson-highlight">
            <strong>Practical tip</strong>

            <span>
              Always leave enough time at the end of the lesson to check
              whether learners understood the main objective.
            </span>
          </div>
        </>
      ),
    },

    {
      title: "Practical Lesson Plan Example",
      content: (
        <>
          <p>
            Consider a teacher preparing a Mathematics lesson for a private
            school class on the topic of fractions.
          </p>

          <p>
            The teacher first identifies the objective: learners should be
            able to identify simple fractions and solve basic fraction
            problems.
          </p>

          <p>
            The teacher then prepares examples, explains the concept,
            demonstrates how to solve problems, gives learners exercises and
            checks their answers.
          </p>

          <div className="lesson-highlight">
            <strong>Sample lesson structure</strong>

            <span>
              Introduction → Explain fractions → Demonstrate examples →
              Learner practice → Questions and assessment → Summary.
            </span>
          </div>

          <p>
            This approach gives the teacher a clear sequence to follow while
            still allowing adjustments when learners need additional
            explanations.
          </p>

          <div className="lesson-points">
            <div>
              <CheckCircle size={18} />
              Set the objective
            </div>

            <div>
              <CheckCircle size={18} />
              Prepare content
            </div>

            <div>
              <CheckCircle size={18} />
              Choose activities
            </div>

            <div>
              <CheckCircle size={18} />
              Prepare materials
            </div>

            <div>
              <CheckCircle size={18} />
              Assess learners
            </div>

            <div>
              <CheckCircle size={18} />
              Review the lesson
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
      question: "What is the main purpose of a lesson plan?",
      options: [
        "To organize what will be taught and how learning will take place",
        "To replace the teacher",
        "To prevent learners from asking questions",
        "To make lessons longer",
      ],
      correct:
        "To organize what will be taught and how learning will take place",
    },

    {
      question: "What should a learning objective describe?",
      options: [
        "What learners should be able to understand or do",
        "The teacher's personal goals",
        "Only the homework for the lesson",
        "The number of students in the class",
      ],
      correct:
        "What learners should be able to understand or do",
    },

    {
      question: "Why should a teacher consider learners' previous knowledge?",
      options: [
        "It helps the teacher connect new learning to what learners already know",
        "It allows the teacher to skip the lesson",
        "It means learners do not need practice",
        "It removes the need for planning",
      ],
      correct:
        "It helps the teacher connect new learning to what learners already know",
    },

    {
      question: "How should lesson content be selected?",
      options: [
        "It should be relevant and appropriate for the learners",
        "It should contain as much information as possible",
        "It should ignore the lesson objective",
        "It should always be copied without changes",
      ],
      correct:
        "It should be relevant and appropriate for the learners",
    },

    {
      question: "Which is an example of a teaching method?",
      options: [
        "Demonstration",
        "Ignoring learners",
        "Arriving late",
        "Avoiding questions",
      ],
      correct: "Demonstration",
    },

    {
      question: "Why are teaching and learning materials useful?",
      options: [
        "They can help learners understand concepts more easily",
        "They replace lesson planning",
        "They eliminate the need for a teacher",
        "They are only useful for decoration",
      ],
      correct:
        "They can help learners understand concepts more easily",
    },

    {
      question: "What should normally happen at the beginning of a lesson?",
      options: [
        "The teacher introduces the topic and connects it to prior knowledge",
        "The teacher immediately ends the lesson",
        "The teacher gives the final examination",
        "The teacher ignores the learners",
      ],
      correct:
        "The teacher introduces the topic and connects it to prior knowledge",
    },

    {
      question: "Why should a teacher assess learners during or after a lesson?",
      options: [
        "To check whether the learning objective has been achieved",
        "Only to punish learners",
        "To avoid explaining difficult concepts",
        "To make the lesson shorter",
      ],
      correct:
        "To check whether the learning objective has been achieved",
    },

    {
      question: "What should a teacher do if learners are struggling during a planned lesson?",
      options: [
        "Adjust the teaching approach and provide additional support",
        "Ignore the problem",
        "End the school year",
        "Blame the learners",
      ],
      correct:
        "Adjust the teaching approach and provide additional support",
    },

    {
      question: "Which sequence is most appropriate for a well-structured lesson?",
      options: [
        "Introduction, teaching and practice, assessment, conclusion",
        "Conclusion, introduction, assessment, teaching",
        "Assessment only",
        "Homework, conclusion, introduction, no teaching",
      ],
      correct:
        "Introduction, teaching and practice, assessment, conclusion",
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
    <div className="module3-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="module3-header">

        <button
          className="module3-back"
          onClick={() => navigate("/training")}
        >
          <ArrowLeft size={18} />

          Back to Modules
        </button>

        <div className="module3-brand">

          <div className="module3-logo">
            <GraduationCap size={23} />
          </div>

          <div>
            <strong>
              TeachMentor
            </strong>

            <span>
              Teacher Preparation
            </span>
          </div>

        </div>

      </header>

      {/* =================================================
          MAIN
      ================================================= */}

      <main className="module3-main">

        {/* =================================================
            MODULE TITLE
        ================================================= */}

        <div className="module3-title">

          <div>

            <span>
              MODULE 03
            </span>

            <h1>
              Lesson Planning & Preparation
            </h1>

            <p>
              Learn how to prepare clear, organized and effective
              lessons for learners in lay private schools.
            </p>

          </div>

          <div className="module3-status">

            <BookOpen size={18} />

            Module 3 of 10

          </div>

        </div>

        {/* =================================================
            LESSON PROGRESS
        ================================================= */}

        {!quizStarted && !completed && (

          <div className="module3-progress">

            <div className="module3-progress-header">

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

            <div className="module3-progress-bar">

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

              {/* =================================================
                  LESSON NAVIGATION
              ================================================= */}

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

                    Take Module 3 Quiz

                    <Trophy size={17} />

                  </button>

                )}

              </div>

            </section>

          )}

        {/* =================================================
            FINAL LESSON NOTE
        ================================================= */}

        {!quizStarted &&
          !completed &&
          lesson ===
            lessons.length - 1 && (

            <div className="module3-note">

              <PlayCircle size={18} />

              You have completed all Module 3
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
                MODULE 3 FINAL QUIZ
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
            MODULE COMPLETED
        ================================================= */}

        {completed &&
          quizPassed && (

            <section className="module-complete">

              <div className="complete-icon">

                <CheckCircle size={40} />

              </div>

              <span>
                MODULE 03 COMPLETED
              </span>

              <h2>
                Excellent work! 🎉
              </h2>

              <p>

                Congratulations! You have successfully
                completed Module 3: Lesson Planning &
                Preparation.

              </p>

              <div className="completion-details">

                <div>

                  <strong>
                    03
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

export default Module3;