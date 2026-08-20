import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Users,
  MessageCircle,
  CheckCircle,
} from "lucide-react";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          <div className="logo-icon">
            <GraduationCap size={25} />
          </div>

          <div>
            <h2>TeachMentor</h2>
            <span>Teacher Preparation Platform</span>
          </div>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#program">Program</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-actions">
          <button
            className="login-button"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

          <button
            className="register-button"
            onClick={() => navigate("/register")}
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero-section" id="home">

        <div className="hero-content">

          <div className="hero-badge">
            <span></span>
            Preparing the next generation of teachers
          </div>

          <h1>
            Start Your Journey
            <br />
            <strong>Into Teaching.</strong>
          </h1>

          <p>
            A professional mentorship and preparation platform for young
            people who want to enter the lay private teaching system.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-button"
              onClick={() => navigate("/register")}
            >
              Join the Program
              <ArrowRight size={19} />
            </button>

            <button
              className="secondary-button"
              onClick={() => navigate("/login")}
            >
              Sign In
            </button>
          </div>

          <div className="hero-trust">
            <div>
              <CheckCircle size={18} />
              Professional mentorship
            </div>

            <div>
              <CheckCircle size={18} />
              Practical preparation
            </div>

            <div>
              <CheckCircle size={18} />
              Career guidance
            </div>
          </div>

        </div>

        {/* HERO CARD */}
        <div className="hero-card-wrapper">

          <div className="glow glow-one"></div>
          <div className="glow glow-two"></div>

          <div className="mentor-card">

            <div className="mentor-top">
              <div className="mentor-icon">
                <GraduationCap size={30} />
              </div>

              <div>
                <span>MENTORSHIP PROGRAM</span>
                <h3>Become a Prepared Teacher</h3>
              </div>
            </div>

            <div className="program-info">
  <div className="program-info-header">
    <span>TEACHER PREPARATION PROGRAM</span>
    <strong>10 Modules</strong>
  </div>

  <p>
    Follow a structured preparation program covering teaching methods,
    classroom management, lesson planning, professional ethics and
    career preparation.
  </p>
</div>

            <div className="mentor-stats">

              <div>
                <BookOpen size={21} />
                <strong>10</strong>
                <span>Training Modules</span>
              </div>

              <div>
                <MessageCircle size={21} />
                <strong>1-on-1</strong>
                <span>Counseling</span>
              </div>

              <div>
                <Users size={21} />
                <strong>Mentor</strong>
                <span>Personal Guidance</span>
              </div>

            </div>

            <button
              className="card-button"
              onClick={() => navigate("/register")}
            >
              Begin Your Preparation
              <ArrowRight size={18} />
            </button>

          </div>
        </div>

      </section>

      {/* PROGRAM */}
      <section className="program-section" id="program">

        <div className="section-heading">

          <span>OUR PROGRAM</span>

          <h2>
            Everything you need to
            <br />
            <strong>prepare for teaching.</strong>
          </h2>

          <p>
            Our program combines counseling, practical training and
            mentorship to help young people confidently begin their
            teaching journey.
          </p>

        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">
              <MessageCircle />
            </div>

            <h3>Personal Counseling</h3>

            <p>
              Receive individual guidance from an experienced mentor
              throughout your preparation.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <BookOpen />
            </div>

            <h3>Teacher Training</h3>

            <p>
              Learn lesson planning, teaching methods, classroom
              management and professional ethics.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <GraduationCap />
            </div>

            <h3>Career Preparation</h3>

            <p>
              Prepare for interviews, classroom demonstrations and
              your first opportunity as a teacher.
            </p>
          </div>

        </div>

      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">

        <div className="about-content">

          <span>OUR MISSION</span>

          <h2>
            Helping young people
            <br />
            <strong>become confident educators.</strong>
          </h2>

          <p>
            We believe that becoming a teacher is more than finding a job.
            It requires preparation, responsibility, character and the
            right guidance.
          </p>

          <p>
            Our platform connects aspiring teachers with experienced
            mentorship so they can enter the private teaching system
            better prepared for the challenges ahead.
          </p>

          <button
            className="primary-button"
            onClick={() => navigate("/register")}
          >
            Start Your Journey
            <ArrowRight size={18} />
          </button>

        </div>

      </section>

      {/* CTA */}
      <section className="cta-section" id="contact">

        <div>

          <span>READY TO BEGIN?</span>

          <h2>
            Your teaching journey
            <br />
            starts here.
          </h2>

          <p>
            Join the preparation program and get the guidance you need
            to take your first step into teaching.
          </p>

          <button
            className="primary-button"
            onClick={() => navigate("/register")}
          >
            Create Your Account
            <ArrowRight size={18} />
          </button>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-logo">
          <div className="logo-icon">
            <GraduationCap size={23} />
          </div>

          <div>
            <strong>TeachMentor</strong>
            <span>Teacher Preparation Platform</span>
          </div>
        </div>

        <p>
          © 2026 TeachMentor. Preparing tomorrow's educators.
        </p>

      </footer>

    </div>
  );
}

export default Home;