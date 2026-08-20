import React from "react";
import {
  Award,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  GraduationCap,
  MapPin,
  School,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";

import "./MentorProfile.css";

function MentorProfile() {
  return (
    <div className="mentor-profile-page">

      {/* HERO */}
      <section className="mentor-hero">

        <div className="mentor-avatar">
          <GraduationCap size={52} />
        </div>

        <div className="mentor-hero-content">
          <span className="mentor-label">
            TEACHMENTOR / PROFESSIONAL MENTOR
          </span>

          <h1>EFFIM COLLINS OKANG</h1>

          <h2>
         Professional Development Mentor
          </h2>

          <div className="mentor-credentials">
            <span>
              <Award size={17} />
              BSc
            </span>

            <span>
              <BriefcaseBusiness size={17} />
              24 Years of Teaching Experience
            </span>

            <span>
              <BookOpen size={17} />
              Mathematics & Further Mathematics
            </span>
          </div>

          <div className="mentor-location">
            <MapPin size={17} />
            Ngaoundéré, Adamawa Region, Cameroon
          </div>
        </div>

      </section>


      {/* PROFILE CONTENT */}
      <main className="mentor-content">

        {/* PROFESSIONAL SUMMARY */}
        <section className="mentor-section">

          <div className="section-title">
            <div className="section-icon">
              <UserIcon />
            </div>

            <div>
              <span>ABOUT THE MENTOR</span>
              <h2>Professional Summary</h2>
            </div>
          </div>

          <div className="mentor-text">

            <p>
              Effim Collins Okang is an experienced education professional
              who began his teaching career in <strong>2002,</strong>, specializing in
              <strong> Mathematics and Further Mathematics</strong> within
              the lay private school sector in Cameroon.
            </p>

            <p>
              Over the course of his 24-year career, he has served in
              <strong> 12 different lay private schools</strong>, working
              with diverse teams of teachers and under different school
              administrations. His experience across these institutions
              has provided him with a broad understanding of teaching,
              school administration, teacher collaboration, student
              development, and professional leadership.
            </p>

            <p>
              Among the 12 schools in which he has served, he has held the
              position of <strong>College Principal in four schools</strong>,
              demonstrating significant experience in educational leadership
              and school administration.
            </p>

            

            <p>
              In addition to his extensive professional experience, he has
              had <strong>4 years of Canadian training in Pedagogy and
              School Administration</strong>, strengthening his knowledge of
              modern educational practices, teaching methodology and
              institutional administration.
            </p>

            <p>
              He also serves as a
              <strong> Private School Administration Consultant</strong>,
              providing professional insight and guidance on school
              administration, teacher management and educational development.
            </p>

          </div>

        </section>


        {/* PROFESSIONAL EXPERIENCE */}
        <section className="mentor-section">

          <div className="section-title">
            <div className="section-icon">
              <BriefcaseBusiness size={22} />
            </div>

            <div>
              <span>CAREER JOURNEY</span>
              <h2>Professional Experience</h2>
            </div>
          </div>

          <div className="experience-card">

            <div className="experience-header">
              <div>
                <span className="experience-period">
                  2002 – Present
                </span>

                <h3>
                  Education, Teaching & School Leadership
                </h3>
              </div>

              <CheckCircle2 size={25} />
            </div>

            <ul>

              <li>
                Specialized in teaching of <strong>Mathematics and Further Mathematics</strong>.
              </li>

              <li>
                Taught in <strong>12 different lay private schools</strong>.
              </li>

              <li>
                Worked with different teams of teachers and school
                administrations.
              </li>

              <li>
                Served as <strong>College Principal in 4 of the 12 schools</strong>.
              </li>

              <li>
                Gained extensive experience in both classroom teaching, school administration
                and educational leadership.
              </li>

              <li>
                Gained <strong>4 years of Canadian training in Pedagogy
                and School Administration</strong>.
              </li>

              <li>
                Serves as a <strong>Private School Administration Consultant</strong>.
              </li>

              <li>
                Currently based in <strong>Ngaoundéré, Adamawa Region</strong>.
              </li>

            </ul>

          </div>

        </section>


        {/* AREAS OF EXPERTISE */}
        <section className="mentor-section">

          <div className="section-title">
            <div className="section-icon">
              <Star size={22} />
            </div>

            <div>
              <span>PROFESSIONAL KNOWLEDGE</span>
              <h2>Areas of Expertise</h2>
            </div>
          </div>

          <div className="expertise-grid">

            <div className="expertise-card">
              <BookOpen size={22} />
              <span>Mathematics & Further Mathematics</span>
            </div>

            <div className="expertise-card">
              <GraduationCap size={22} />
              <span>Teacher Training & Development</span>
            </div>

            <div className="expertise-card">
              <School size={22} />
              <span>School Leadership & Administration</span>
            </div>

            <div className="expertise-card">
              <Users size={22} />
              <span>Classroom Management</span>
            </div>

            <div className="expertise-card">
              <BookOpen size={22} />
              <span>Teaching Methodology</span>
            </div>

            <div className="expertise-card">
              <CheckCircle2 size={22} />
              <span>Student Assessment</span>
            </div>

            <div className="expertise-card">
              <ShieldCheck size={22} />
              <span>Teacher Professionalism & Ethics</span>
            </div>

            <div className="expertise-card">
              <Users size={22} />
              <span>Career Guidance</span>
            </div>

            <div className="expertise-card">
              <Award size={22} />
              <span>Professional Development</span>
            </div>

            <div className="expertise-card">
              <School size={22} />
              <span>Private School Administration Consulting</span>
            </div>

            <div className="expertise-card">
              <GraduationCap size={22} />
              <span>Pedagogy</span>
            </div>

            <div className="expertise-card">
              <BriefcaseBusiness size={22} />
              <span>Educational Leadership</span>
            </div>

          </div>

        </section>


        {/* EDUCATION & TRAINING */}
        <section className="mentor-section">

          <div className="section-title">
            <div className="section-icon">
              <GraduationCap size={22} />
            </div>

            <div>
              <span>QUALIFICATIONS</span>
              <h2>Education & Professional Training</h2>
            </div>
          </div>

          <div className="qualification-grid">

            <div className="qualification-card">
              <Award size={26} />

              <div>
                <span>ACADEMIC QUALIFICATION</span>
                <h3>BSc</h3>
              </div>
            </div>

            <div className="qualification-card">
              <GraduationCap size={26} />

              <div>
                <span>PROFESSIONAL TRAINING</span>
                <h3>
                  4 Years of Canadian Training
                </h3>

                <p>
                  In Pedagogy & School Administration
                </p>
              </div>
            </div>

            <div className="qualification-card">
              <BriefcaseBusiness size={26} />

              <div>
                <span>PROFESSIONAL ROLE</span>
                <h3>
                  Private School Administration Consultant
                </h3>
              </div>
            </div>

          </div>

        </section>


        {/* MENTORSHIP */}
        <section className="mentorship-card">

          <div className="mentorship-icon">
            <Users size={30} />
          </div>

          <div className="mentorship-content">

            <span>MENTORSHIP PROGRAM</span>

            <h2>
              Weekly Mentor Follow-up
            </h2>

            <p>
              Providing practical guidance to aspiring and developing
              teachers as they prepare for the realities and responsibilities
              of the teaching profession.
            </p>

            <div className="mentorship-details">

              <div>
                <small>FOLLOW-UP PERIOD</small>
                <strong>7 Days</strong>
              </div>

              <div>
                <small>MENTORSHIP FEE</small>
                <strong>5,000 FCFA / Week</strong>
              </div>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}


/* Small reusable icon */
function UserIcon() {
  return <Users size={22} />;
}

export default MentorProfile;