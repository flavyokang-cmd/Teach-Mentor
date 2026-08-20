import React from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  Lock,
  Menu,
  MessageCircle,
  School,
  ShieldCheck,
  Smartphone,
  Target,
  Users,
  WalletCards,
  UserRound,
  X,
} from "lucide-react";

import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [mobileMenu, setMobileMenu] = React.useState(false);

  const [modulesUnlocked, setModulesUnlocked] =
    React.useState(
      () =>
        localStorage.getItem("teachmentor_modules_paid") === "true"
    );

  const [showPayment, setShowPayment] = React.useState(false);

  const [showMentorshipPayment, setShowMentorshipPayment] =
    React.useState(false);

  const [paymentMethod, setPaymentMethod] =
    React.useState("mtn");

  /* =========================================
     TRAINING MODULES
  ========================================= */

  const modules = [
    {
      number: 1,
      title: "Understanding Private School Teaching",
      description:
        "Understand what it means to teach in a lay private school and the responsibilities of a professional teacher.",
      icon: <School size={22} />,
    },
    {
      number: 2,
      title: "The Role of a Teacher",
      description:
        "Learn the responsibilities, professional behaviour and attitudes expected from teachers.",
      icon: <Users size={22} />,
    },
    {
      number: 3,
      title: "Understanding Your Students",
      description:
        "Learn how to understand students, identify their learning needs and support their development.",
      icon: <Target size={22} />,
    },
    {
      number: 4,
      title: "Classroom Management",
      description:
        "Develop practical skills for managing students and maintaining a productive classroom.",
      icon: <LayoutDashboard size={22} />,
    },
    {
      number: 5,
      title: "Teaching Methods",
      description:
        "Explore practical teaching methods and learn when to use different approaches.",
      icon: <BookOpen size={22} />,
    },
    {
      number: 6,
      title: "Student Assessment",
      description:
        "Learn how to evaluate student understanding and monitor learning progress.",
      icon: <CheckCircle2 size={22} />,
    },
    {
      number: 7,
      title: "Communication Skills",
      description:
        "Develop communication skills for working with students, parents and school administration.",
      icon: <MessageCircle size={22} />,
    },
    {
      number: 8,
      title: "Professional Ethics",
      description:
        "Understand the ethical standards and professional conduct expected from teachers.",
      icon: <ShieldCheck size={22} />,
    },
    {
      number: 9,
      title: "Building Your Teaching Career",
      description:
        "Learn how to develop yourself professionally and build a successful teaching career.",
      icon: <Award size={22} />,
    },
    {
      number: 10,
      title: "Final Teacher Preparation",
      description:
        "Review the knowledge and skills required before entering lay private school teaching.",
      icon: <GraduationCap size={22} />,
    },
  ];

  /* =========================================
     OPEN MODULE
  ========================================= */

  const openModule = (number) => {
    if (!modulesUnlocked) {
      setShowPayment(true);
      return;
    }

    navigate(`/module/${number}`);
  };

  /* =========================================
     DEMO TRAINING PAYMENT
  ========================================= */

  const completeDemoPayment = () => {
    localStorage.setItem(
      "teachmentor_modules_paid",
      "true"
    );

    setModulesUnlocked(true);
    setShowPayment(false);
  };

  /* =========================================
     DEMO MENTORSHIP PAYMENT
  ========================================= */

  const completeMentorshipPayment = () => {
    localStorage.setItem(
      "teachmentor_mentorship_paid",
      "true"
    );

    setShowMentorshipPayment(false);

    alert(
      "Mentorship payment confirmed successfully."
    );
  };

  return (
    <div className="dashboard">

      {/* =========================================
          MOBILE OVERLAY
      ========================================= */}

      {mobileMenu && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileMenu(false)}
        />
      )}

      {/* =========================================
          SIDEBAR
      ========================================= */}

      <aside
        className={`dashboard-sidebar ${
          mobileMenu ? "sidebar-open" : ""
        }`}
      >

        <div className="sidebar-top">

          {/* BRAND */}

          <div className="brand">

            <div className="brand-mark">
              <GraduationCap size={25} />
            </div>

            <div className="brand-text">
              <strong>TeachMentor</strong>
              <span>Teacher Development</span>
            </div>

            <button
              type="button"
              className="sidebar-close"
              onClick={() => setMobileMenu(false)}
            >
              <X size={20} />
            </button>

          </div>

          {/* USER */}

          <div className="sidebar-user">

            <div className="user-avatar">
              F
            </div>

            <div>
              <strong>Teacher Learner</strong>
              <span>Training account</span>
            </div>

          </div>

          {/* NAVIGATION */}

          <nav className="sidebar-nav">

            <button
              type="button"
              className="nav-item active"
              onClick={() => {
                setMobileMenu(false);

                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
            >
              <LayoutDashboard size={19} />
              Dashboard
            </button>

            <a
              href="#training-access"
              className="nav-item"
              onClick={() => setMobileMenu(false)}
            >
              <CreditCard size={19} />
              Training Access
            </a>

            <a
              href="#curriculum"
              className="nav-item"
              onClick={() => setMobileMenu(false)}
            >
              <BookOpen size={19} />
              Training Modules
            </a>

            <button
              type="button"
              className="nav-item"
              onClick={() => {
                setMobileMenu(false);
                navigate("/mentor-profile");
              }}
            >
              <UserRound size={19} />
              Mentor Profile
            </button>

            <a
              href="#mentorship"
              className="nav-item"
              onClick={() => setMobileMenu(false)}
            >
              <MessageCircle size={19} />
              Weekly Mentorship
            </a>

            <a
              href="#payments"
              className="nav-item"
              onClick={() => setMobileMenu(false)}
            >
              <WalletCards size={19} />
              Payment Methods
            </a>

          </nav>

        </div>

        {/* SIDEBAR BOTTOM */}

        <div className="sidebar-bottom">

          <div className="sidebar-help">
            <MessageCircle size={18} />

            <div>
              <strong>Need help?</strong>
              <span>Contact a mentor</span>
            </div>
          </div>

          <div className="sidebar-version">
            TeachMentor Platform
            <span>v1.0</span>
          </div>

        </div>

      </aside>

      {/* =========================================
          MAIN CONTENT
      ========================================= */}

      <div className="dashboard-content">

        {/* TOPBAR */}

        <header className="dashboard-topbar">

          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMobileMenu(true)}
          >
            <Menu size={22} />
          </button>

          <div className="topbar-breadcrumb">

            <span>Teacher Preparation</span>

            <ChevronRight size={15} />

            <strong>Dashboard</strong>

          </div>

          <div className="topbar-right">

            <div className="secure-status">
              <ShieldCheck size={16} />
              Secure learning environment
            </div>

          </div>

        </header>

        {/* =========================================
            MAIN
        ========================================= */}

        <main className="dashboard-main">

          {/* =========================================
              HERO
          ========================================= */}

          <section className="dashboard-hero">

            <div className="hero-content">

              <div className="hero-label">
                <span className="hero-dot" />
                TEACHMENTOR TEACHER DEVELOPMENT
              </div>

              <h1>
                Become a confident,
                <br />
                <em>professional teacher.</em>
              </h1>

              <p>
                Build the knowledge, classroom skills and
                professional attitude required to teach
                successfully in lay private schools.
              </p>

              <div className="hero-actions">

                <button
                  type="button"
                  className="hero-primary"
                  onClick={() => {
                    if (modulesUnlocked) {
                      navigate("/module/1");
                    } else {
                      setShowPayment(true);
                    }
                  }}
                >
                  {modulesUnlocked
                    ? "Start Training"
                    : "Begin Training"}

                  <ArrowRight size={18} />
                </button>

                <button
                  type="button"
                  className="hero-secondary"
                  onClick={() =>
                    navigate("/mentor-profile")
                  }
                >
                  Meet Your Mentor
                </button>

              </div>

            </div>

            {/* HERO VISUAL */}

            <div className="hero-visual">

              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />

              <div className="hero-teacher-card">

                <div className="teacher-card-icon">
                  <GraduationCap size={32} />
                </div>

                <span>YOUR JOURNEY</span>

                <strong>
                  Teacher
                  <br />
                  Preparation
                </strong>

                {/* ALWAYS 0% */}

                <div className="progress-info">
                  <span>Progress</span>
                  <strong>0%</strong>
                </div>

                <div className="mini-progress">
                  <span style={{ width: "0%" }} />
                </div>

                <small>
                  10 modules • lessons • quizzes
                </small>

              </div>

              {/* FLOATING LITTLE CARDS */}

              <div className="floating-stat stat-one">

                <BookOpen size={18} />

                <div>
                  <strong>10</strong>
                  <span>Modules</span>
                </div>

              </div>

              <div className="floating-stat stat-two">

                <CheckCircle2 size={18} />

                <div>
                  <strong>Quizzes</strong>
                  <span>After lessons</span>
                </div>

              </div>

              <div className="floating-stat stat-three">

                <Award size={18} />

                <div>
                  <strong>Mentor</strong>
                  <span>Weekly support</span>
                </div>

              </div>

            </div>

          </section>

          {/* =========================================
              QUICK STATS
          ========================================= */}

          <section className="quick-stats">

            <div className="quick-stat">

              <div className="quick-icon purple">
                <BookOpen size={20} />
              </div>

              <div>
                <strong>10</strong>
                <span>Training Modules</span>
              </div>

            </div>

            <div className="quick-stat">

              <div className="quick-icon blue">
                <CheckCircle2 size={20} />
              </div>

              <div>
                <strong>Lessons + Quizzes</strong>
                <span>Learn and test</span>
              </div>

            </div>

            <div className="quick-stat">

              <div className="quick-icon gold">
                <Award size={20} />
              </div>

              <div>
                <strong>0%</strong>
                <span>Career Readiness</span>
              </div>

            </div>

            <div className="quick-stat">

              <div className="quick-icon green">
                <Users size={20} />
              </div>

              <div>
                <strong>Mentorship</strong>
                <span>Weekly support</span>
              </div>

            </div>

          </section>

          {/* =========================================
              PAYMENT ACCESS CARDS
          ========================================= */}

          <section
            className="access-cards"
            id="training-access"
          >

            {/* TRAINING */}

            <article className="training-access-card">

              <div className="training-access-icon">

                {modulesUnlocked ? (
                  <CheckCircle2 size={28} />
                ) : (
                  <Lock size={28} />
                )}

              </div>

              <div className="training-access-content">

                <span className="access-label">
                  ONLINE TRAINING
                </span>

                <h2>
                  {modulesUnlocked
                    ? "Training Unlocked"
                    : "Unlock Teacher Training"}
                </h2>

                <p>
                  Access all 10 teacher training modules,
                  lessons and quizzes.
                </p>

              </div>

              <div className="training-access-action">

                {!modulesUnlocked ? (
                  <>
                    <div className="access-price">
                      <small>ONE-TIME</small>
                      <strong>2,000 FCFA</strong>
                    </div>

                    <button
                      type="button"
                      className="unlock-button"
                      onClick={() =>
                        setShowPayment(true)
                      }
                    >
                      Unlock Modules
                      <ArrowRight size={17} />
                    </button>
                  </>
                ) : (
                  <div className="access-unlocked">
                    <CheckCircle2 size={17} />
                    Unlocked
                  </div>
                )}

              </div>

            </article>

            {/* MENTORSHIP */}

            <article
              className="mentorship-card"
              id="mentorship"
            >

              <div className="mentorship-icon">
                <MessageCircle size={28} />
              </div>

              <div className="mentorship-content">

                <span className="section-eyebrow">
                  WEEKLY MENTORSHIP
                </span>

                <h2>
                  Weekly Mentor Follow-up
                </h2>

                <p>
                  Receive professional guidance,
                  teaching support and career advice
                  from your mentor.
                </p>

              </div>

              <div className="mentorship-price">

                <small>7 DAYS</small>

                <strong>
                  5,000 FCFA
                </strong>

                <button
                  type="button"
                  className="mentorship-button"
                  onClick={() =>
                    setShowMentorshipPayment(true)
                  }
                >
                  Get Mentorship
                  <ArrowRight size={16} />
                </button>

              </div>

            </article>

          </section>

          {/* =========================================
              MENTOR PROFILE
          ========================================= */}

          <section className="mentor-preview-section">

            <div className="mentor-preview-card">

              <div className="mentor-preview-avatar">

                <img
                  src="/mentor-photo.png"
                  alt="Teacher Mentor"
                />

              </div>

              <div className="mentor-preview-content">

                <span className="section-eyebrow">
                  YOUR PROFESSIONAL MENTOR
                </span>

                <h2>
                  EFFIM COLLINS OKANG
                </h2>

                <h3>
                  Senior Teacher Training &
                  Professional Development Mentor
                </h3>

                <p>
                  BSc | 24 Years of Teaching Experience |
                  Mathematics & Further Mathematics
                </p>

                <div className="mentor-preview-stats">

                  <span>
                    <strong>24</strong>
                    Years Experience
                  </span>

                  <span>
                    <strong>12</strong>
                    Private Schools
                  </span>

                  <span>
                    <strong>4</strong>
                    Principal Roles
                  </span>

                </div>

                <button
                  type="button"
                  className="mentor-profile-button"
                  onClick={() =>
                    navigate("/mentor-profile")
                  }
                >
                  View Full Mentor Profile
                  <ArrowRight size={17} />
                </button>

              </div>

            </div>

          </section>

          {/* =========================================
              PAYMENT METHODS
          ========================================= */}

          <section
            className="payment-methods"
            id="payments"
          >

            <div className="payment-heading">

              <div className="payment-heading-icon">
                <WalletCards size={21} />
              </div>

              <div>

                <strong>
                  Available Payment Methods
                </strong>

                <span>
                  Pay securely using mobile money.
                </span>

              </div>

            </div>

            <div className="payment-options">

              <div className="payment-option">

                <div className="payment-option-icon mtn">
                  <Smartphone size={20} />
                </div>

                <div>
                  <strong>
                    MTN Mobile Money
                  </strong>

                  <span>
                    Mobile payment
                  </span>
                </div>

              </div>

              <div className="payment-option">

                <div className="payment-option-icon orange">
                  <Smartphone size={20} />
                </div>

                <div>
                  <strong>
                    Orange Money
                  </strong>

                  <span>
                    Mobile payment
                  </span>
                </div>

              </div>

            </div>

          </section>

          {/* =========================================
              CURRICULUM
          ========================================= */}

          <section
            className="curriculum-section"
            id="curriculum"
          >

            <div className="section-heading curriculum-heading">

              <div>

                <span className="section-eyebrow">
                  TEACHER TRAINING
                </span>

                <h2>
                  Your professional
                  <br />
                  teaching journey.
                </h2>

                <p>
                  Complete all ten modules to develop
                  the knowledge, practical skills and
                  professional attitude required for
                  teaching in lay private schools.
                </p>

              </div>

              <div className="curriculum-count">

                <strong>0%</strong>
                <span>Progress</span>

              </div>

            </div>

            <div className="curriculum-grid">

              {modules.map((module) => (

                <article
                  className={`module-card ${
                    !modulesUnlocked
                      ? "module-locked"
                      : ""
                  }`}
                  key={module.number}
                >

                  <div className="module-card-top">

                    <span className="module-number">
                      {String(module.number).padStart(
                        2,
                        "0"
                      )}
                    </span>

                    <div className="module-icon">
                      {module.icon}
                    </div>

                  </div>

                  <div className="module-content">

                    <span className="module-label">
                      MODULE{" "}
                      {String(module.number).padStart(
                        2,
                        "0"
                      )}
                    </span>

                    <h3>
                      {module.title}
                    </h3>

                    <p>
                      {module.description}
                    </p>

                  </div>

                  <div className="module-footer">

                    <span>

                      {modulesUnlocked ? (
                        <BookOpen size={15} />
                      ) : (
                        <Lock size={15} />
                      )}

                      {modulesUnlocked
                        ? "Lessons + Quiz"
                        : "Locked — 2,000 FCFA"}

                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        openModule(module.number)
                      }
                    >

                      {modulesUnlocked ? (
                        <>
                          Open
                          <ArrowRight size={15} />
                        </>
                      ) : (
                        <>
                          <Lock size={15} />
                          Unlock
                        </>
                      )}

                    </button>

                  </div>

                </article>

              ))}

            </div>

          </section>

          {/* =========================================
              CAREER READINESS
          ========================================= */}

          <section className="career-readiness-card">

            <div className="career-readiness-icon">
              <Target size={27} />
            </div>

            <div className="career-readiness-content">

              <span className="section-eyebrow">
                CAREER READINESS
              </span>

              <h2>
                Your Career Readiness Score
              </h2>

              <p>
                Complete your training modules and
                quizzes to build your professional
                readiness.
              </p>

            </div>

            <div className="readiness-score">

              <strong>0%</strong>

              <span>
                Not started
              </span>

            </div>

          </section>

          {/* =========================================
              HOW IT WORKS
          ========================================= */}

          <section className="journey-section">

            <div className="journey-header">

              <span className="section-eyebrow">
                HOW IT WORKS
              </span>

              <h2>
                From learner to classroom-ready teacher.
              </h2>

            </div>

            <div className="journey-steps">

              <div className="journey-step">

                <span>01</span>

                <div>
                  <GraduationCap size={21} />
                </div>

                <h3>Unlock</h3>

                <p>
                  Pay 2,000 FCFA to unlock the
                  complete teacher training.
                </p>

              </div>

              <div className="journey-line" />

              <div className="journey-step">

                <span>02</span>

                <div>
                  <BookOpen size={21} />
                </div>

                <h3>Learn</h3>

                <p>
                  Study the practical lessons in
                  each training module.
                </p>

              </div>

              <div className="journey-line" />

              <div className="journey-step">

                <span>03</span>

                <div>
                  <CheckCircle2 size={21} />
                </div>

                <h3>Take Quizzes</h3>

                <p>
                  Test your understanding after
                  each module.
                </p>

              </div>

              <div className="journey-line" />

              <div className="journey-step">

                <span>04</span>

                <div>
                  <MessageCircle size={21} />
                </div>

                <h3>Get Mentored</h3>

                <p>
                  Get weekly professional support
                  for 5,000 FCFA.
                </p>

              </div>

            </div>

          </section>

          {/* =========================================
              FINAL CTA
          ========================================= */}

          <section className="final-cta">

            <div className="final-cta-icon">
              <GraduationCap size={30} />
            </div>

            <div>

              <span>
                YOUR TEACHING JOURNEY STARTS HERE
              </span>

              <h2>
                Ready to become a professional teacher?
              </h2>

              <p>
                Unlock your training and build the
                knowledge and skills needed for
                successful teaching.
              </p>

            </div>

            <button
              type="button"
              onClick={() => {
                if (modulesUnlocked) {
                  navigate("/module/1");
                } else {
                  setShowPayment(true);
                }
              }}
            >

              {modulesUnlocked
                ? "Start Training"
                : "Pay 2,000 FCFA"}

              <ArrowRight size={18} />

            </button>

          </section>

          {/* =========================================
              TRAINING PAYMENT MODAL
          ========================================= */}

          {showPayment && !modulesUnlocked && (

            <div className="payment-modal-overlay">

              <div className="payment-modal">

                <button
                  type="button"
                  className="payment-modal-close"
                  onClick={() => setShowPayment(false)}
                >
                  <X size={20} />
                </button>

                <div className="payment-modal-icon">
                  <BookOpen size={28} />
                </div>

                <span className="modal-label">
                  TRAINING ACCESS
                </span>

                <h2>
                  Unlock 10 Modules
                </h2>

                <p>
                  Pay the one-time training access fee
                  to open all teacher training modules.
                </p>

                <div className="payment-amount">

                  <span>
                    One-time access
                  </span>

                  <strong>
                    2,000 FCFA
                  </strong>

                </div>

                {/* MTN */}

                <button
                  type="button"
                  className={`payment-choice ${
                    paymentMethod === "mtn"
                      ? "selected"
                      : ""
                  }`}
                  onClick={() =>
                    setPaymentMethod("mtn")
                  }
                >

                  <div className="choice-icon mtn">
                    <Smartphone size={20} />
                  </div>

                  <div>

                    <strong>
                      MTN Mobile Money
                    </strong>

                    <span>
                      Pay with MTN MoMo
                    </span>

                  </div>

                  <span className="choice-radio" />

                </button>

                {/* ORANGE */}

                <button
                  type="button"
                  className={`payment-choice ${
                    paymentMethod === "orange"
                      ? "selected"
                      : ""
                  }`}
                  onClick={() =>
                    setPaymentMethod("orange")
                  }
                >

                  <div className="choice-icon orange">
                    <Smartphone size={20} />
                  </div>

                  <div>

                    <strong>
                      Orange Money
                    </strong>

                    <span>
                      Pay with Orange Money
                    </span>

                  </div>

                  <span className="choice-radio" />

                </button>

                <button
                  type="button"
                  className="confirm-payment-button"
                  onClick={completeDemoPayment}
                >
                  Confirm Payment
                  <ArrowRight size={18} />
                </button>

                <small className="demo-payment-note">
                  Demo payment interface. Connect MTN
                  Mobile Money or Orange Money API for
                  real transactions.
                </small>

              </div>

            </div>

          )}

          {/* =========================================
              MENTORSHIP PAYMENT MODAL
          ========================================= */}

          {showMentorshipPayment && (

            <div className="payment-modal-overlay">

              <div className="payment-modal">

                <button
                  type="button"
                  className="payment-modal-close"
                  onClick={() =>
                    setShowMentorshipPayment(false)
                  }
                >
                  <X size={20} />
                </button>

                <div className="payment-modal-icon">
                  <MessageCircle size={28} />
                </div>

                <span className="modal-label">
                  WEEKLY MENTORSHIP
                </span>

                <h2>
                  5,000 FCFA / 7 Days
                </h2>

                <p>
                  Choose your mobile money method to
                  activate weekly mentor follow-up.
                </p>

                <div className="payment-amount">

                  <span>
                    Mentorship period
                  </span>

                  <strong>
                    7 DAYS
                  </strong>

                </div>

                <button
                  type="button"
                  className={`payment-choice ${
                    paymentMethod === "mtn"
                      ? "selected"
                      : ""
                  }`}
                  onClick={() =>
                    setPaymentMethod("mtn")
                  }
                >

                  <div className="choice-icon mtn">
                    <Smartphone size={20} />
                  </div>

                  <div>

                    <strong>
                      MTN Mobile Money
                    </strong>

                    <span>
                      Pay with MTN MoMo
                    </span>

                  </div>

                  <span className="choice-radio" />

                </button>

                <button
                  type="button"
                  className={`payment-choice ${
                    paymentMethod === "orange"
                      ? "selected"
                      : ""
                  }`}
                  onClick={() =>
                    setPaymentMethod("orange")
                  }
                >

                  <div className="choice-icon orange">
                    <Smartphone size={20} />
                  </div>

                  <div>

                    <strong>
                      Orange Money
                    </strong>

                    <span>
                      Pay with Orange Money
                    </span>

                  </div>

                  <span className="choice-radio" />

                </button>

                <button
                  type="button"
                  className="confirm-payment-button"
                  onClick={completeMentorshipPayment}
                >
                  Pay 5,000 FCFA
                  <ArrowRight size={18} />
                </button>

                <small className="demo-payment-note">
                  Demo payment interface. Connect MTN
                  Mobile Money or Orange Money API for
                  real transactions.
                </small>

              </div>

            </div>

          )}

          {/* =========================================
              PROFESSIONAL FOOTER
          ========================================= */}

          <footer className="dashboard-footer">

            <div className="footer-brand">

              <strong>
                TeachMentor
              </strong>

              <span>
                Professional Teacher Development Platform
              </span>

            </div>

            <div className="footer-platform">

              <span>
                Teacher Preparation
              </span>

              <span>
                Lay Private Schools
              </span>

              <span>
                Professional Development
              </span>

            </div>

            <div className="footer-developer">

              <span className="developer-label">
                DEVELOPED BY
              </span>

              <strong>
                Okang Flavy Effim
              </strong>

              <span>
                Software Developer & Digital Solutions Designer
              </span>

            </div>

            <div className="footer-mentor">

              <span className="mentor-label">
                PROFESSIONAL MENTOR
              </span>

              <strong>
                Effim Collins Okang
              </strong>

              <span>
                Senior Teacher Training & Professional
                Development Mentor
              </span>

            </div>

            <div className="footer-bottom">

              <span>
                © {new Date().getFullYear()} TeachMentor.
                All rights reserved.
              </span>

              <span>
                Built for professional growth.
              </span>

            </div>

          </footer>

        </main>

      </div>

    </div>
  );
}

export default Dashboard;