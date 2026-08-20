import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle,
  GraduationCap,
  Lightbulb,
  Trophy,
  RotateCcw,
  XCircle,
} from "lucide-react";

function Module1() {
  const navigate = useNavigate();

  const [lesson, setLesson] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(0);

  const lessons = [
    {
      title: "Understanding Teaching in lay privte schools",
      content:
        "Teaching in a lay private school requires more than knowledge of a subject. An effective teacher must understand learners, plan effectively, communicate clearly, manage the classroom and evaluate learning.",
      points: [
        "Teaching is both an academic and professional responsibility.",
        "Teachers must adapt to different learner needs.",
        "Professional conduct affects the quality of education.",
      ],
    },
    {
      title: "The Responsibilities of a Teacher",
      content:
        "A teacher is responsible for preparing lessons, presenting content, assessing learners, managing classroom activities, communicating with parents and maintaining professional standards.",
      points: [
        "Prepare lessons before entering the classroom.",
        "Monitor learner progress.",
        "Create a safe and productive learning environment.",
      ],
    },
    {
      title: "Professional Attitude",
      content:
        "A professional teacher demonstrates punctuality, patience, fairness, respect, responsibility and continuous willingness to improve.",
      points: [
        "Treat learners fairly.",
        "Respect colleagues and school administration.",
        "Accept constructive feedback.",
      ],
    },
    {
      title: "Understanding Learners",
      content:
        "Learners differ in their abilities, previous knowledge, interests and learning needs. Effective teachers use different instructional approaches instead of assuming that every learner learns in exactly the same way.",
      points: [
        "Identify learning difficulties early.",
        "Use different teaching strategies.",
        "Encourage participation and questions.",
      ],
    },
  ];

  const questions = [
    {
      question:
        "A teacher notices that a significant number of learners can memorize definitions but cannot apply the same concepts to practical situations. Which response best demonstrates professional teaching practice?",
      options: [
        "Continue memorization exercises until learners reproduce the definitions perfectly.",
        "Reduce the amount of content so learners are not challenged by application tasks.",
        "Introduce application-based activities and use assessment to identify where learners struggle.",
        "Allow learners to memorize model answers because examination performance is the main objective.",
      ],
      answer: 2,
      explanation:
        "Application activities allow the teacher to identify and address the gap between recalling information and using knowledge.",
    },
    {
      question:
        "Which situation most clearly demonstrates that classroom management is part of effective teaching rather than a separate responsibility?",
      options: [
        "A teacher maintains learning routines that allow learners to participate without unnecessary disruption.",
        "A teacher gives learners identical grades regardless of their performance.",
        "A teacher avoids asking questions because questions may interrupt the lesson.",
        "A teacher spends the entire lesson copying notes onto the board.",
      ],
      answer: 0,
      explanation:
        "Effective classroom routines support participation and protect instructional time, making classroom management an integral part of teaching.",
    },
    {
      question:
        "A teacher receives constructive criticism from the school administration after an observed lesson. Which action best reflects professional development?",
      options: [
        "Ignore the feedback because experienced teachers should not need correction.",
        "Defend every teaching decision before considering the observations.",
        "Use the feedback to identify areas for improvement and adjust future lessons.",
        "Avoid future observations so that the same criticism cannot occur.",
      ],
      answer: 2,
      explanation:
        "Professional teachers use constructive feedback to reflect on their practice and improve future instruction.",
    },
    {
      question:
        "Why is it professionally important for a teacher to consider differences among learners when planning instruction?",
      options: [
        "Because all learners must eventually receive exactly the same explanation.",
        "Because learners may differ in prior knowledge, abilities and learning needs.",
        "Because teachers should avoid assessing learners with different abilities.",
        "Because individual learner differences eliminate the need for lesson planning.",
      ],
      answer: 1,
      explanation:
        "Learners can differ substantially in prior knowledge, abilities and learning needs, so instruction may need appropriate adaptation.",
    },
    {
      question:
        "A teacher arrives at school on time but repeatedly enters the classroom several minutes after the scheduled lesson begins. Which professional principle is most directly affected?",
      options: [
        "Punctuality and responsible use of instructional time.",
        "Subject specialization and academic qualification.",
        "Learner intelligence and examination ability.",
        "School infrastructure and classroom decoration.",
      ],
      answer: 0,
      explanation:
        "Repeatedly starting lessons late affects punctuality and reduces the instructional time available to learners.",
    },
    {
      question:
        "Which approach provides the strongest evidence that a teacher is assessing whether learners can actually use what they have learned?",
      options: [
        "Asking learners only to repeat definitions exactly as presented.",
        "Asking learners to copy a completed example without modification.",
        "Giving learners a new but related problem that requires application of the concept.",
        "Checking whether learners have written every sentence from the board.",
      ],
      answer: 2,
      explanation:
        "A new but related problem requires learners to transfer and apply knowledge rather than simply reproduce memorized material.",
    },
    {
      question:
        "A learner consistently avoids answering questions because the learner is afraid of being mocked after making mistakes. What should a professional teacher prioritize?",
      options: [
        "Increase public correction so the learner becomes less sensitive to mistakes.",
        "Create an environment where mistakes can be addressed respectfully as part of learning.",
        "Stop asking the learner any questions for the rest of the academic year.",
        "Allow other learners to answer every question on the learner's behalf.",
      ],
      answer: 1,
      explanation:
        "A respectful learning environment encourages participation and allows mistakes to become opportunities for learning.",
    },
    {
      question:
        "Which combination best represents the core responsibilities of an effective classroom teacher?",
      options: [
        "Lesson preparation, instruction, assessment and classroom management.",
        "Entertainment, punishment, note copying and examination ranking.",
        "Attendance recording, school decoration, financial accounting and transport.",
        "Textbook memorization, silence enforcement, grading and competition only.",
      ],
      answer: 0,
      explanation:
        "Preparation, instruction, assessment and classroom management are central responsibilities of effective classroom teaching.",
    },
    {
      question:
        "A teacher discovers that a lesson was poorly understood by many learners. What is the most professionally appropriate next step?",
      options: [
        "Assume the learners were unwilling to study and continue with the next topic.",
        "Repeat the exact lesson without considering why learners struggled.",
        "Review the evidence, identify the difficulty and modify the teaching approach.",
        "Remove the topic from the curriculum because some learners struggled.",
      ],
      answer: 2,
      explanation:
        "Reviewing evidence and modifying instruction allows the teacher to respond to actual learning difficulties.",
    },
    {
      question:
        "Which statement best distinguishes professional teaching from simply presenting information?",
      options: [
        "Professional teaching focuses only on covering the largest possible amount of content.",
        "Professional teaching combines subject knowledge with planning, learner support, assessment and reflection.",
        "Professional teaching requires teachers to use one teaching method for every learner.",
        "Professional teaching is successful whenever the teacher finishes every textbook chapter.",
      ],
      answer: 1,
      explanation:
        "Professional teaching involves more than content delivery; it includes planning, learner support, assessment and continuous reflection.",
    },
  ];

  const currentQuestionData = questions[currentQuestion];

  const startQuiz = () => {
    setQuizStarted(true);
    setQuizFinished(false);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setScore(0);
  };

  const selectAnswer = (index) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
  };

  const nextQuestion = () => {
    if (selectedAnswer === null) return;

    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);

    if (selectedAnswer === currentQuestionData.answer) {
      setScore((previous) => previous + 1);
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
      setSelectedAnswer(null);
    } else {
      const finalScore =
        score + (selectedAnswer === currentQuestionData.answer ? 1 : 0);

      setScore(finalScore);
      setQuizFinished(true);
    }
  };

  const percentage = Math.round((score / questions.length) * 100);
  const passed = percentage >= 70;

  if (quizStarted && quizFinished) {
    return (
      <div style={styles.page}>
        <header style={styles.header}>
          <button
            style={styles.backButton}
            onClick={() => navigate("/dashboard")}
          >
            <ArrowLeft size={18} />
            Dashboard
          </button>

          <div style={styles.brand}>
            <GraduationCap size={22} />
            Teach<span>Mentor</span>
          </div>
        </header>

        <main style={styles.container}>
          <section style={styles.resultCard}>
            <div
              style={{
                ...styles.resultIcon,
                background: passed ? "#dcfce7" : "#fee2e2",
                color: passed ? "#16a34a" : "#dc2626",
              }}
            >
              {passed ? (
                <Trophy size={42} />
              ) : (
                <XCircle size={42} />
              )}
            </div>

            <span style={styles.label}>MODULE 01 QUIZ COMPLETE</span>

            <h1 style={styles.resultTitle}>
              {passed ? "Excellent Work!" : "Keep Practising"}
            </h1>

            <p style={styles.resultText}>
              You scored {score} out of {questions.length} questions.
              {passed
                ? " You have successfully demonstrated a strong understanding of the module."
                : " Review the lessons and try the assessment again."}
            </p>

            <div style={styles.scoreCircle}>
              <strong>{percentage}%</strong>
              <span>Your Score</span>
            </div>

            <div style={styles.resultStats}>
              <div>
                <strong>{score}</strong>
                <span>Correct</span>
              </div>

              <div>
                <strong>{questions.length - score}</strong>
                <span>Incorrect</span>
              </div>

              <div>
                <strong>{questions.length}</strong>
                <span>Total</span>
              </div>
            </div>

            <div style={styles.resultButtons}>
              <button style={styles.primaryButton} onClick={startQuiz}>
                <RotateCcw size={17} />
                Retake Quiz
              </button>

              <button
                style={styles.secondaryButton}
                onClick={() => {
                  setQuizStarted(false);
                  setQuizFinished(false);
                }}
              >
                Review Module
              </button>
            </div>
          </section>
        </main>
      </div>
    );
  }

  if (quizStarted) {
    const progress =
      ((currentQuestion + 1) / questions.length) * 100;

    return (
      <div style={styles.page}>
        <header style={styles.header}>
          <button
            style={styles.backButton}
            onClick={() => {
              setQuizStarted(false);
              setQuizFinished(false);
            }}
          >
            <ArrowLeft size={18} />
            Exit Quiz
          </button>

          <div style={styles.brand}>
            <GraduationCap size={22} />
            Teach<span>Mentor</span>
          </div>
        </header>

        <main style={styles.quizContainer}>
          <div style={styles.quizTop}>
            <div>
              <span style={styles.label}>MODULE 01 ASSESSMENT</span>
              <h1 style={styles.quizTitle}>
                Professional Teaching Knowledge
              </h1>
            </div>

            <div style={styles.questionCounter}>
              {currentQuestion + 1}/{questions.length}
            </div>
          </div>

          <div style={styles.progressTrack}>
            <div
              style={{
                ...styles.progressBar,
                width: `${progress}%`,
              }}
            />
          </div>

          <section style={styles.questionCard}>
            <div style={styles.questionNumber}>
              QUESTION {String(currentQuestion + 1).padStart(2, "0")}
            </div>

            <h2 style={styles.questionTitle}>
              {currentQuestionData.question}
            </h2>

            <div style={styles.options}>
              {currentQuestionData.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect =
                  selectedAnswer !== null &&
                  index === currentQuestionData.answer;
                const isWrong =
                  isSelected &&
                  selectedAnswer !== currentQuestionData.answer;

                return (
                  <button
                    key={option}
                    onClick={() => selectAnswer(index)}
                    style={{
                      ...styles.option,
                      ...(isSelected ? styles.selectedOption : {}),
                      ...(isCorrect ? styles.correctOption : {}),
                      ...(isWrong ? styles.wrongOption : {}),
                    }}
                  >
                    <span style={styles.optionLetter}>
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span style={styles.optionText}>{option}</span>

                    {isCorrect && (
                      <CheckCircle size={20} />
                    )}

                    {isWrong && (
                      <XCircle size={20} />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedAnswer !== null && (
              <div
                style={{
                  ...styles.feedback,
                  background:
                    selectedAnswer === currentQuestionData.answer
                      ? "#f0fdf4"
                      : "#fef2f2",
                  borderColor:
                    selectedAnswer === currentQuestionData.answer
                      ? "#bbf7d0"
                      : "#fecaca",
                  color:
                    selectedAnswer === currentQuestionData.answer
                      ? "#166534"
                      : "#991b1b",
                }}
              >
                <strong>
                  {selectedAnswer === currentQuestionData.answer
                    ? "Correct"
                    : "Review this answer"}
                </strong>

                <p>{currentQuestionData.explanation}</p>
              </div>
            )}

            <div style={styles.quizFooter}>
              <span style={styles.quizHint}>
                Select the best answer before continuing.
              </span>

              <button
                style={{
                  ...styles.primaryButton,
                  opacity: selectedAnswer === null ? 0.5 : 1,
                }}
                disabled={selectedAnswer === null}
                onClick={nextQuestion}
              >
                {currentQuestion === questions.length - 1
                  ? "Finish Quiz"
                  : "Next Question"}
                <ArrowRight size={17} />
              </button>
            </div>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <button
          style={styles.backButton}
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div style={styles.brand}>
          <GraduationCap size={22} />
          Teach<span>Mentor</span>
        </div>
      </header>

      <main style={styles.container}>
        {/* HERO */}
        <section style={styles.hero}>
          <div style={styles.heroIcon}>
            <BookOpen size={31} />
          </div>

          <div>
            <span style={styles.label}>MODULE 01</span>

            <h1 style={styles.title}>
              Understanding Private School Teaching
            </h1>

            <p style={styles.description}>
              Build a strong professional foundation for teaching in a
              lay private school.
            </p>
          </div>
        </section>

        {/* PROGRESS */}
        <section style={styles.progressCard}>
          <div style={styles.progressTop}>
            <strong>
              Lesson {lesson + 1} of {lessons.length}
            </strong>

            <strong>
              {Math.round(
                ((lesson + 1) / lessons.length) * 100
              )}
              %
            </strong>
          </div>

          <div style={styles.progressTrack}>
            <div
              style={{
                ...styles.progressBar,
                width: `${((lesson + 1) / lessons.length) * 100}%`,
              }}
            />
          </div>
        </section>

        {/* LESSON */}
        <section style={styles.lessonCard}>
          <div style={styles.lessonHeader}>
            <div style={styles.lessonNumber}>
              {String(lesson + 1).padStart(2, "0")}
            </div>

            <div>
              <span style={styles.lessonLabel}>LESSON</span>

              <h2 style={styles.lessonTitle}>
                {lessons[lesson].title}
              </h2>
            </div>
          </div>

          <div style={styles.lessonContent}>
            <p>{lessons[lesson].content}</p>

            <div style={styles.keyPoint}>
              <div style={styles.lightbulb}>
                <Lightbulb size={20} />
              </div>

              <div>
                <strong>Key Learning Points</strong>

                <ul>
                  {lessons[lesson].points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div style={styles.navigation}>
            <button
              style={{
                ...styles.secondaryButton,
                opacity: lesson === 0 ? 0.45 : 1,
              }}
              disabled={lesson === 0}
              onClick={() => setLesson(lesson - 1)}
            >
              <ArrowLeft size={17} />
              Previous
            </button>

            {lesson < lessons.length - 1 ? (
              <button
                style={styles.primaryButton}
                onClick={() => setLesson(lesson + 1)}
              >
                Next Lesson
                <ArrowRight size={17} />
              </button>
            ) : (
              <button
                style={styles.primaryButton}
                onClick={startQuiz}
              >
                Start Difficult Quiz
                <ArrowRight size={17} />
              </button>
            )}
          </div>
        </section>

        {/* MODULE FEATURES */}
        <section style={styles.infoGrid}>
          <div style={styles.infoCard}>
            <BookOpen size={22} />
            <div>
              <strong>4 Lessons</strong>
              <span>Professional learning content</span>
            </div>
          </div>

          <div style={styles.infoCard}>
            <CheckCircle size={22} />
            <div>
              <strong>10 Questions</strong>
              <span>Advanced assessment</span>
            </div>
          </div>

          <div style={styles.infoCard}>
            <GraduationCap size={22} />
            <div>
              <strong>70% Pass Mark</strong>
              <span>Module certification target</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #f8faff 0%, #eef2ff 50%, #f8fafc 100%)",
    color: "#172033",
    fontFamily:
      "Inter, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
  },

  header: {
    height: "72px",
    padding: "0 6%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "rgba(255,255,255,0.94)",
    borderBottom: "1px solid #e5e7eb",
    position: "sticky",
    top: 0,
    zIndex: 10,
    backdropFilter: "blur(14px)",
  },

  brand: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "20px",
    fontWeight: 900,
    color: "#172033",
  },

  brandSpan: {
    color: "#6366f1",
  },

  backButton: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    border: "none",
    background: "transparent",
    color: "#64748b",
    fontWeight: 700,
    cursor: "pointer",
  },

  container: {
    width: "92%",
    maxWidth: "1080px",
    margin: "0 auto",
    padding: "45px 0 70px",
  },

  hero: {
    display: "flex",
    alignItems: "center",
    gap: "22px",
    padding: "36px",
    borderRadius: "28px",
    background:
      "linear-gradient(135deg, #312e81, #4f46e5, #7c3aed)",
    color: "#fff",
    boxShadow: "0 25px 60px rgba(79,70,229,0.22)",
  },

  heroIcon: {
    width: "70px",
    height: "70px",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.14)",
  },

  label: {
    display: "block",
    fontSize: "10px",
    fontWeight: 900,
    letterSpacing: "2px",
    color: "#818cf8",
  },

  title: {
    margin: "8px 0",
    fontSize: "clamp(26px, 4vw, 40px)",
    lineHeight: 1.15,
    letterSpacing: "-1px",
  },

  description: {
    margin: 0,
    maxWidth: "720px",
    lineHeight: 1.7,
    color: "rgba(255,255,255,0.78)",
  },

  progressCard: {
    marginTop: "22px",
    padding: "22px 25px",
    background: "#fff",
    borderRadius: "20px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 12px 35px rgba(15,23,42,0.05)",
  },

  progressTop: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "12px",
    fontSize: "13px",
  },

  progressTrack: {
    width: "100%",
    height: "9px",
    borderRadius: "20px",
    background: "#e5e7eb",
    overflow: "hidden",
  },

  progressBar: {
    height: "100%",
    borderRadius: "20px",
    background: "linear-gradient(90deg, #4f46e5, #8b5cf6)",
    transition: "width .3s ease",
  },

  lessonCard: {
    marginTop: "22px",
    padding: "35px",
    background: "#fff",
    borderRadius: "25px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 20px 50px rgba(15,23,42,0.07)",
  },

  lessonHeader: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    paddingBottom: "25px",
    borderBottom: "1px solid #edf0f4",
  },

  lessonNumber: {
    width: "50px",
    height: "50px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "14px",
    background: "#eef2ff",
    color: "#4f46e5",
    fontWeight: 900,
  },

  lessonLabel: {
    fontSize: "10px",
    fontWeight: 900,
    letterSpacing: "1.5px",
    color: "#6366f1",
  },

  lessonTitle: {
    margin: "5px 0 0",
    fontSize: "26px",
  },

  lessonContent: {
    padding: "25px 0",
  },

  keyPoint: {
    display: "flex",
    gap: "14px",
    marginTop: "25px",
    padding: "20px",
    borderRadius: "17px",
    background: "#f5f3ff",
    border: "1px solid #ddd6fe",
    color: "#4c1d95",
  },

  lightbulb: {
    width: "40px",
    height: "40px",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "12px",
    color: "#7c3aed",
    background: "#ede9fe",
  },

  navigation: {
    display: "flex",
    justifyContent: "space-between",
    gap: "15px",
    paddingTop: "22px",
    borderTop: "1px solid #edf0f4",
  },

  primaryButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "13px 20px",
    border: "none",
    borderRadius: "12px",
    color: "#fff",
    background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
    fontWeight: 800,
    cursor: "pointer",
    boxShadow: "0 8px 20px rgba(79,70,229,.18)",
  },

  secondaryButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "13px 20px",
    border: "1px solid #dfe3ea",
    borderRadius: "12px",
    color: "#475569",
    background: "#fff",
    fontWeight: 800,
    cursor: "pointer",
  },

  infoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: "15px",
    marginTop: "22px",
  },

  infoCard: {
    display: "flex",
    alignItems: "center",
    gap: "13px",
    padding: "19px",
    background: "#fff",
    borderRadius: "18px",
    border: "1px solid #e5e7eb",
    color: "#4f46e5",
  },

  quizContainer: {
    width: "92%",
    maxWidth: "1050px",
    margin: "0 auto",
    padding: "45px 0 70px",
  },

  quizTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    marginBottom: "20px",
  },

  quizTitle: {
    margin: "7px 0 0",
    fontSize: "30px",
  },

  questionCounter: {
    padding: "12px 17px",
    borderRadius: "12px",
    background: "#fff",
    border: "1px solid #e5e7eb",
    fontWeight: 900,
    color: "#4f46e5",
  },

  questionCard: {
    marginTop: "28px",
    padding: "38px",
    background: "#fff",
    borderRadius: "25px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 20px 50px rgba(15,23,42,.07)",
  },

  questionNumber: {
    fontSize: "10px",
    fontWeight: 900,
    letterSpacing: "1.5px",
    color: "#6366f1",
    marginBottom: "14px",
  },

  questionTitle: {
    margin: 0,
    fontSize: "23px",
    lineHeight: 1.55,
  },

  options: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "14px",
    marginTop: "28px",
  },

  option: {
    minHeight: "90px",
    display: "flex",
    alignItems: "flex-start",
    gap: "13px",
    padding: "17px",
    textAlign: "left",
    border: "1px solid #dfe4ec",
    borderRadius: "16px",
    background: "#fafbfc",
    color: "#475569",
    cursor: "pointer",
    fontSize: "14px",
    lineHeight: 1.55,
  },

  selectedOption: {
    borderColor: "#6366f1",
    background: "#eef2ff",
  },

  correctOption: {
    borderColor: "#22c55e",
    background: "#f0fdf4",
    color: "#166534",
  },

  wrongOption: {
    borderColor: "#ef4444",
    background: "#fef2f2",
    color: "#991b1b",
  },

  optionLetter: {
    width: "31px",
    height: "31px",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "9px",
    background: "#e9edf3",
    color: "#475569",
    fontWeight: 900,
  },

  optionText: {
    flex: 1,
  },

  feedback: {
    marginTop: "20px",
    padding: "17px",
    borderRadius: "14px",
    border: "1px solid",
    lineHeight: 1.6,
    fontSize: "13px",
  },

  quizFooter: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "15px",
    marginTop: "25px",
    paddingTop: "22px",
    borderTop: "1px solid #edf0f4",
  },

  quizHint: {
    color: "#8a93a3",
    fontSize: "12px",
  },

  resultCard: {
    maxWidth: "700px",
    margin: "20px auto",
    padding: "50px 35px",
    textAlign: "center",
    background: "#fff",
    borderRadius: "28px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 25px 60px rgba(15,23,42,.08)",
  },

  resultIcon: {
    width: "85px",
    height: "85px",
    margin: "0 auto 22px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
  },

  resultTitle: {
    margin: "10px 0",
    fontSize: "34px",
  },

  resultText: {
    maxWidth: "550px",
    margin: "0 auto",
    color: "#64748b",
    lineHeight: 1.7,
  },

  scoreCircle: {
    width: "145px",
    height: "145px",
    margin: "30px auto",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    background: "#eef2ff",
    color: "#4f46e5",
  },

  resultStats: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: "12px",
    marginTop: "25px",
  },

  resultButtons: {
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    marginTop: "28px",
  },
};

export default Module1;