import React from "react";
import { Link } from "react-router-dom";

function Admin() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f172a, #172554)",
        color: "#ffffff",
        padding: "40px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* HEADER */}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
            marginBottom: "35px",
          }}
        >
          <div>
            <p
              style={{
                color: "#60a5fa",
                fontWeight: "700",
                marginBottom: "8px",
              }}
            >
              TEACHMENTOR ADMIN
            </p>

            <h1
              style={{
                fontSize: "36px",
                margin: 0,
              }}
            >
              Administration Panel
            </h1>

            <p
              style={{
                color: "#cbd5e1",
                marginTop: "10px",
              }}
            >
              Manage teachers, counseling requests
              and platform activity.
            </p>
          </div>

          <Link
            to="/"
            style={{
              textDecoration: "none",
              background: "#2563eb",
              color: "#ffffff",
              padding: "12px 20px",
              borderRadius: "10px",
              fontWeight: "700",
            }}
          >
            ← Home
          </Link>
        </div>

        {/* STATISTICS */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          <Stat
            title="Total Teachers"
            value="0"
            icon="👨‍🏫"
          />

          <Stat
            title="Counseling Requests"
            value="1"
            icon="📋"
          />

          <Stat
            title="Pending Requests"
            value="0"
            icon="⏳"
          />

          <Stat
            title="Completed Sessions"
            value="0"
            icon="✅"
          />
        </div>

        {/* ADMIN MENU */}

        <div
          style={{
            background:
              "rgba(255,255,255,0.08)",
            border:
              "1px solid rgba(255,255,255,0.1)",
            borderRadius: "20px",
            padding: "25px",
            backdropFilter: "blur(15px)",
          }}
        >
          <h2>Administration</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(230px, 1fr))",
              gap: "18px",
              marginTop: "20px",
            }}
          >
            <AdminLink
              to="/counseling-requests"
              icon="📋"
              title="Counseling Requests"
              text="Review and manage teacher counseling requests."
            />

            <AdminLink
              to="/dashboard"
              icon="📊"
              title="Dashboard"
              text="View TeachMentor platform statistics."
            />

            <AdminLink
              to="/register"
              icon="👤"
              title="Teacher Registration"
              text="Open the teacher registration page."
            />

            <AdminLink
              to="/"
              icon="🏠"
              title="Home"
              text="Return to the TeachMentor homepage."
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ title, value, icon }) {
  return (
    <div
      style={{
        background:
          "rgba(255,255,255,0.08)",
        border:
          "1px solid rgba(255,255,255,0.1)",
        borderRadius: "18px",
        padding: "25px",
        backdropFilter: "blur(15px)",
      }}
    >
      <div style={{ fontSize: "30px" }}>
        {icon}
      </div>

      <div
        style={{
          fontSize: "32px",
          fontWeight: "800",
          marginTop: "10px",
        }}
      >
        {value}
      </div>

      <div
        style={{
          color: "#cbd5e1",
          marginTop: "5px",
        }}
      >
        {title}
      </div>
    </div>
  );
}

function AdminLink({ to, icon, title, text }) {
  return (
    <Link
      to={to}
      style={{
        textDecoration: "none",
        color: "#ffffff",
        background:
          "rgba(255,255,255,0.06)",
        border:
          "1px solid rgba(255,255,255,0.08)",
        borderRadius: "15px",
        padding: "20px",
      }}
    >
      <div style={{ fontSize: "30px" }}>
        {icon}
      </div>

      <h3>{title}</h3>

      <p
        style={{
          color: "#cbd5e1",
          lineHeight: 1.5,
        }}
      >
        {text}
      </p>
    </Link>
  );
}

export default Admin;