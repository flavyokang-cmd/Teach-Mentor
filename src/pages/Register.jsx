import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  Lock,
  GraduationCap,
  Briefcase,
  MapPin,
  BookOpen,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "",
    educationLevel: "",
    fieldOfStudy: "",
    institution: "",
    graduationYear: "",
    teachingExperience: "",
    yearsExperience: "",
    subjects: "",
    teachingLevel: "",
    employmentStatus: "",
    preferredLocation: "",
    careerGoal: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (!formData.terms) {
      alert("Please accept the Terms & Conditions.");
      return;
    }

    // Temporary registration for frontend testing
    localStorage.setItem(
      "teacherMentorUser",
      JSON.stringify(formData)
    );

    navigate("/dashboard");
  };

  return (
    <div className="register-page">

      {/* LEFT SIDE */}
      <section className="register-visual">

        <div className="visual-background"></div>

        <div className="visual-content">

          <div className="brand-mark">
            <GraduationCap size={27} />
          </div>

          <div className="brand-name">
            Teach<span>Mentor</span>
          </div>

          <div className="visual-badge">
            <CheckCircle2 size={16} />
            Teacher Preparation Platform
          </div>

          <h1>
            Start your journey
            <span> toward teaching.</span>
          </h1>

          <p>
            Create your professional profile and get access to structured
            teacher preparation, career guidance and mentorship.
          </p>

          <div className="visual-features">

            <div className="visual-feature">
              <div className="feature-icon">
                <BookOpen size={19} />
              </div>

              <div>
                <strong>Professional Training</strong>
                <span>
                  Learn essential teaching skills through structured modules.
                </span>
              </div>
            </div>

            <div className="visual-feature">
              <div className="feature-icon">
                <Briefcase size={19} />
              </div>

              <div>
                <strong>Career Preparation</strong>
                <span>
                  Prepare your CV, applications and interviews.
                </span>
              </div>
            </div>

            <div className="visual-feature">
              <div className="feature-icon">
                <GraduationCap size={19} />
              </div>

              <div>
                <strong>Teacher Mentorship</strong>
                <span>
                  Develop the confidence and skills needed for teaching.
                </span>
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* RIGHT SIDE */}
      <section className="register-form-area">

        <div className="register-container">

          <div className="mobile-brand">
            <GraduationCap size={23} />
            <strong>
              Teach<span>Mentor</span>
            </strong>
          </div>

          <div className="form-heading">
            <span className="form-eyebrow">
              CREATE YOUR ACCOUNT
            </span>

            <h2>Build your professional profile</h2>

            <p>
              Tell us about yourself so we can personalize your
              teacher preparation journey.
            </p>
          </div>

          <form
            className="registration-form"
            onSubmit={handleSubmit}
          >

            {/* PERSONAL INFORMATION */}

            <div className="form-section">

              <div className="section-heading">
                <div className="section-number">01</div>

                <div>
                  <h3>Personal Information</h3>
                  <p>Basic information about you.</p>
                </div>
              </div>

              <div className="form-grid">

                <div className="input-group full-width">
                  <label>Full Name</label>

                  <div className="input-wrapper">
                    <User size={18} />

                    <input
                      type="text"
                      name="fullName"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label>Email Address</label>

                  <div className="input-wrapper">
                    <Mail size={18} />

                    <input
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label>Phone Number</label>

                  <div className="input-wrapper">
                    <Phone size={18} />

                    <input
                      type="tel"
                      name="phone"
                      placeholder="+237 6XX XXX XXX"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label>Gender</label>

                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      Select gender
                    </option>
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                    <option value="other">Other</option>
                    <option value="prefer-not">
                      Prefer not to say
                    </option>
                  </select>
                </div>

                <div className="input-group">
                  <label>Preferred Location</label>

                  <div className="input-wrapper">
                    <MapPin size={18} />

                    <input
                      type="text"
                      name="preferredLocation"
                      placeholder="e.g. Ngaoundéré"
                      value={formData.preferredLocation}
                      onChange={handleChange}
                    />
                  </div>
                </div>

              </div>

            </div>

            {/* EDUCATION */}

            <div className="form-section">

              <div className="section-heading">
                <div className="section-number">02</div>

                <div>
                  <h3>Education Background</h3>
                  <p>Tell us about your academic qualification.</p>
                </div>
              </div>

              <div className="form-grid">

                <div className="input-group">
                  <label>Highest Level of Education</label>

                  <select
                    name="educationLevel"
                    value={formData.educationLevel}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      Select qualification
                    </option>

                    <option value="gce-ol">
                      GCE O/L
                    </option>

                    <option value="gce-al">
                      GCE A/L
                    </option>

                    <option value="hnd">
                      HND
                    </option>

                    <option value="bachelor">
                      Bachelor's Degree
                    </option>

                    <option value="master">
                      Master's Degree
                    </option>

                    <option value="phd">
                      PhD
                    </option>

                    <option value="other">
                      Other
                    </option>
                  </select>
                </div>

                <div className="input-group">
                  <label>Field of Study</label>

                  <div className="input-wrapper">
                    <GraduationCap size={18} />

                    <input
                      type="text"
                      name="fieldOfStudy"
                      placeholder="e.g. Computer Science"
                      value={formData.fieldOfStudy}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label>Institution Attended</label>

                  <div className="input-wrapper">
                    <BookOpen size={18} />

                    <input
                      type="text"
                      name="institution"
                      placeholder="School or university"
                      value={formData.institution}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label>Graduation Year</label>

                  <input
                    type="number"
                    name="graduationYear"
                    placeholder="e.g. 2025"
                    value={formData.graduationYear}
                    onChange={handleChange}
                  />
                </div>

              </div>

            </div>

            {/* TEACHING INFORMATION */}

            <div className="form-section">

              <div className="section-heading">
                <div className="section-number">03</div>

                <div>
                  <h3>Teaching Background</h3>
                  <p>Help us understand your teaching experience.</p>
                </div>
              </div>

              <div className="form-grid">

                <div className="input-group">
                  <label>Teaching Experience</label>

                  <select
                    name="teachingExperience"
                    value={formData.teachingExperience}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      Select option
                    </option>

                    <option value="none">
                      No teaching experience
                    </option>

                    <option value="less-than-1">
                      Less than 1 year
                    </option>

                    <option value="1-2">
                      1–2 years
                    </option>

                    <option value="3-5">
                      3–5 years
                    </option>

                    <option value="5-plus">
                      More than 5 years
                    </option>
                  </select>
                </div>

                <div className="input-group">
                  <label>Preferred Teaching Level</label>

                  <select
                    name="teachingLevel"
                    value={formData.teachingLevel}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      Select level
                    </option>

                    <option value="nursery">
                      Nursery
                    </option>

                    <option value="primary">
                      Primary
                    </option>

                    <option value="secondary">
                      Secondary
                    </option>

                    <option value="high-school">
                      High School
                    </option>

                    <option value="any">
                      Any Level
                    </option>
                  </select>
                </div>

                <div className="input-group full-width">
                  <label>Subjects You Can Teach</label>

                  <div className="input-wrapper">
                    <BookOpen size={18} />

                    <input
                      type="text"
                      name="subjects"
                      placeholder="e.g. Mathematics, Computer Science, English"
                      value={formData.subjects}
                      onChange={handleChange}
                    />
                  </div>
                </div>

              </div>

            </div>

            {/* CAREER */}

            <div className="form-section">

              <div className="section-heading">
                <div className="section-number">04</div>

                <div>
                  <h3>Career Information</h3>
                  <p>Tell us about your professional goals.</p>
                </div>
              </div>

              <div className="form-grid">

                <div className="input-group">
                  <label>Current Employment Status</label>

                  <select
                    name="employmentStatus"
                    value={formData.employmentStatus}
                    onChange={handleChange}
                  >
                    <option value="">
                      Select status
                    </option>

                    <option value="student">
                      Student
                    </option>

                    <option value="unemployed">
                      Currently Unemployed
                    </option>

                    <option value="employed">
                      Employed
                    </option>

                    <option value="self-employed">
                      Self-employed
                    </option>

                    <option value="teacher">
                      Already Teaching
                    </option>
                  </select>
                </div>

                <div className="input-group">
                  <label>Career Goal</label>

                  <select
                    name="careerGoal"
                    value={formData.careerGoal}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      Select goal
                    </option>

                    <option value="become-teacher">
                      Become a Teacher
                    </option>

                    <option value="improve-teaching">
                      Improve My Teaching Skills
                    </option>

                    <option value="find-school">
                      Find a Teaching Job
                    </option>

                    <option value="career-growth">
                      Career Growth
                    </option>

                    <option value="mentorship">
                      Professional Mentorship
                    </option>
                  </select>
                </div>

              </div>

            </div>

            {/* ACCOUNT */}

            <div className="form-section">

              <div className="section-heading">
                <div className="section-number">05</div>

                <div>
                  <h3>Secure Your Account</h3>
                  <p>Create your TeachMentor login credentials.</p>
                </div>
              </div>

              <div className="form-grid">

                <div className="input-group">
                  <label>Password</label>

                  <div className="input-wrapper">

                    <Lock size={18} />

                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Create a password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowPassword(!showPassword)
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

                <div className="input-group">
                  <label>Confirm Password</label>

                  <div className="input-wrapper">

                    <Lock size={18} />

                    <input
                      type={
                        showConfirmPassword
                          ? "text"
                          : "password"
                      }
                      name="confirmPassword"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowConfirmPassword(
                          !showConfirmPassword
                        )
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>

                  </div>
                </div>

              </div>

            </div>

            {/* TERMS */}

            <label className="terms-checkbox">

              <input
                type="checkbox"
                name="terms"
                checked={formData.terms}
                onChange={handleChange}
              />

              <span>
                I agree to the TeachMentor Terms &
                Conditions and Privacy Policy.
              </span>

            </label>

            <button
              type="submit"
              className="create-account-button"
            >
              Create My Account

              <ArrowRight size={19} />
            </button>

            <div className="login-link">
              Already have an account?

              <Link to="/login">
                Sign in
              </Link>
            </div>

          </form>

        </div>

      </section>

    </div>
  );
}

export default Register;