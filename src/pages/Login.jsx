import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";

import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      return;
    }

    // Temporary login for testing.
    // Later this can be connected to your backend.
    navigate("/dashboard");
  };

  return (
    <div className="auth-page">

      {/* Floating decorative elements */}
      <div className="auth-floating-card floating-one">
        <GraduationCap size={20} />
        <span>Teacher Training</span>
      </div>

      <div className="auth-floating-card floating-two">
        <ShieldCheck size={20} />
        <span>Professional Learning</span>
      </div>

      <div className="auth-layout">

        {/* LEFT SIDE */}
        <section className="auth-showcase">

          <div className="showcase-content">

            <div className="auth-brand">
              <div className="auth-brand-icon">
                <GraduationCap size={27} />
              </div>

              <div>
                <strong>TeachMentor</strong>
                <span>Teacher Preparation Platform</span>
              </div>
            </div>

            <div className="showcase-text">

              <span className="showcase-label">
                TEACHER PREPARATION PROGRAM
              </span>

              <h1>
                Become ready to
                <span> teach with confidence.</span>
              </h1>

              <p>
                Build the knowledge, practical skills and professional
                attitude required to become an effective teacher in
                lay private schools.
              </p>

            </div>

            <div className="showcase-features">

              <div className="showcase-feature">
                <div>
                  <GraduationCap size={20} />
                </div>

                <section>
                  <strong>Professional Training</strong>
                  <span>
                    Learn practical teaching skills through structured
                    training modules.
                  </span>
                </section>
              </div>

              <div className="showcase-feature">
                <div>
                  <ShieldCheck size={20} />
                </div>

                <section>
                  <strong>Learn & Practise</strong>
                  <span>
                    Complete lessons and quizzes to test your understanding.
                  </span>
                </section>
              </div>

            </div>

          </div>

          <div className="showcase-footer">
            © 2026 TeachMentor · Teacher Preparation Platform
          </div>

        </section>


        {/* RIGHT SIDE */}
        <section className="auth-form-area">

          <div className="auth-card">

            <div className="mobile-brand">
              <div className="auth-brand-icon">
                <GraduationCap size={24} />
              </div>

              <strong>TeachMentor</strong>
            </div>

            <div className="auth-heading">

              <span className="auth-small-title">
                WELCOME BACK
              </span>

              <h2>
                Sign in to your account
              </h2>

              <p>
                Continue your journey toward becoming a professional teacher.
              </p>

            </div>


            <form onSubmit={handleSubmit}>

              {/* EMAIL */}
              <div className="form-group">

                <label htmlFor="email">
                  Email Address
                </label>

                <div className="input-wrapper">

                  <Mail size={18} />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />

                </div>

              </div>


              {/* PASSWORD */}
              <div className="form-group">

                <div className="label-row">

                  <label htmlFor="password">
                    Password
                  </label>

                  <button
                    type="button"
                    className="forgot-password"
                  >
                    Forgot password?
                  </button>

                </div>

                <div className="input-wrapper">

                  <Lock size={18} />

                  <input
                    id="password"
                    name="password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </div>


              {/* SUBMIT */}
              <button
                type="submit"
                className="auth-submit"
              >
                Sign In

                <ArrowRight size={18} />
              </button>

            </form>


            <div className="auth-divider">
              <span>OR</span>
            </div>


            <div className="auth-register">

              <span>
                Don't have an account?
              </span>

              <Link to="/register">
                Create an account
              </Link>

            </div>

          </div>

        </section>

      </div>
    </div>
  );
}

export default Login;