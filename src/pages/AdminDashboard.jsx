import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  UserPlus,
  CalendarDays,
  MessageCircle,
  CreditCard,
  BarChart3,
  Settings,
  Bell,
  LogOut,
  GraduationCap,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Search,
  RefreshCw,
  ArrowRight,
} from "lucide-react";

import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] =
    useState("dashboard");

  const [requests, setRequests] = useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [searchTerm, setSearchTerm] =
    useState("");

  /* =====================================================
     LOAD COUNSELING REQUESTS
  ===================================================== */

  const loadRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/counseling"
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Could not load counseling requests."
        );
      }

      setRequests(
        data.requests || []
      );
    } catch (err) {
      console.error(err);

      setError(
        "Unable to connect to the TeachMentor server. Make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  /* =====================================================
     ACCEPT REQUEST
  ===================================================== */

  const handleAccept = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/counseling/${id}/accept`,
        {
          method: "PUT",
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Could not accept request."
        );
      }

      await loadRequests();
    } catch (err) {
      console.error(err);

      alert(
        err.message ||
          "Could not accept the counseling request."
      );
    }
  };

  /* =====================================================
     REJECT REQUEST
  ===================================================== */

  const handleReject = async (id) => {
    const confirmed =
      window.confirm(
        "Are you sure you want to reject this counseling request?"
      );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/counseling/${id}/reject`,
        {
          method: "PUT",
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Could not reject request."
        );
      }

      await loadRequests();
    } catch (err) {
      console.error(err);

      alert(
        err.message ||
          "Could not reject the counseling request."
      );
    }
  };

  /* =====================================================
     VIEW REQUEST
  ===================================================== */

  const handleView = (request) => {
    navigate(
      `/manage-counseling?id=${request.id}`
    );
  };

  /* =====================================================
     DATE FORMAT
  ===================================================== */

  const formatDate = (date) => {
    if (!date) {
      return "-";
    }

    const formatted =
      new Date(date);

    if (
      Number.isNaN(
        formatted.getTime()
      )
    ) {
      return date;
    }

    return formatted.toLocaleDateString(
      "en-GB",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  /* =====================================================
     TIME FORMAT
  ===================================================== */

  const formatTime = (time) => {
    if (!time) {
      return "-";
    }

    return String(time).substring(
      0,
      5
    );
  };

  /* =====================================================
     SEARCH
  ===================================================== */

  const filteredRequests =
    requests.filter((request) => {
      const search =
        searchTerm.toLowerCase();

      return (
        request.fullname
          ?.toLowerCase()
          .includes(search) ||
        request.email
          ?.toLowerCase()
          .includes(search) ||
        request.topic
          ?.toLowerCase()
          .includes(search)
      );
    });

  /* =====================================================
     STATISTICS
  ===================================================== */

  const pendingRequests =
    requests.filter(
      (request) =>
        request.status ===
        "Pending"
    ).length;

  const acceptedRequests =
    requests.filter(
      (request) =>
        request.status ===
        "Accepted"
    ).length;

  const rejectedRequests =
    requests.filter(
      (request) =>
        request.status ===
        "Rejected"
    ).length;

  /* =====================================================
     PAYMENT NAVIGATION
  ===================================================== */

  const openPayments = () => {
    navigate("/admin/payments");
  };

  return (
    <div className="admin-page">

      {/* =================================================
          SIDEBAR
      ================================================= */}

      <aside className="admin-sidebar">

        {/* BRAND */}

        <div className="admin-brand">

          <div className="admin-logo">
            <GraduationCap
              size={24}
            />
          </div>

          <div>
            <strong>
              TeachMentor
            </strong>

            <span>
              Administration
            </span>
          </div>

        </div>

        {/* PROFILE */}

        <div className="admin-profile">

          <div className="admin-avatar">
            F
          </div>

          <div>
            <strong>
              Father's Account
            </strong>

            <span>
              Platform Owner
            </span>
          </div>

        </div>

        {/* NAVIGATION */}

        <nav className="admin-nav">

          <button
            className={
              activeSection ===
              "dashboard"
                ? "active"
                : ""
            }
            onClick={() =>
              setActiveSection(
                "dashboard"
              )
            }
          >
            <LayoutDashboard
              size={18}
            />

            Dashboard
          </button>

          <button
            className={
              activeSection ===
              "applications"
                ? "active"
                : ""
            }
            onClick={() =>
              setActiveSection(
                "applications"
              )
            }
          >
            <UserPlus
              size={18}
            />

            Applications

            <small>
              0
            </small>
          </button>

          <button
            className={
              activeSection ===
              "trainees"
                ? "active"
                : ""
            }
            onClick={() =>
              setActiveSection(
                "trainees"
              )
            }
          >
            <Users size={18} />

            Trainees

            <small>
              0
            </small>
          </button>

          <button
            className={
              activeSection ===
              "counseling"
                ? "active"
                : ""
            }
            onClick={() =>
              setActiveSection(
                "counseling"
              )
            }
          >
            <CalendarDays
              size={18}
            />

            Counseling

            <small>
              {pendingRequests}
            </small>
          </button>

          <button
            className={
              activeSection ===
              "messages"
                ? "active"
                : ""
            }
            onClick={() =>
              setActiveSection(
                "messages"
              )
            }
          >
            <MessageCircle
              size={18}
            />

            Messages

            <small>
              0
            </small>
          </button>

          {/* =========================
              PAYMENTS
          ========================= */}

          <button
            className={
              activeSection ===
              "payments"
                ? "active"
                : ""
            }
            onClick={() => {
              setActiveSection(
                "payments"
              );

              openPayments();
            }}
          >
            <CreditCard
              size={18}
            />

            Payments

            <ArrowRight
              size={14}
              className="nav-arrow"
            />
          </button>

          <button
            className={
              activeSection ===
              "reports"
                ? "active"
                : ""
            }
            onClick={() =>
              setActiveSection(
                "reports"
              )
            }
          >
            <BarChart3
              size={18}
            />

            Reports
          </button>

          <button
            className={
              activeSection ===
              "settings"
                ? "active"
                : ""
            }
            onClick={() =>
              setActiveSection(
                "settings"
              )
            }
          >
            <Settings
              size={18}
            />

            Settings
          </button>

        </nav>

        {/* LOGOUT */}

        <button
          className="admin-logout"
          onClick={() =>
            navigate("/")
          }
        >
          <LogOut size={18} />
          Logout
        </button>

      </aside>

      {/* =================================================
          MAIN
      ================================================= */}

      <main className="admin-main">

        {/* HEADER */}

        <header className="admin-header">

          <div>

            <span className="admin-label">
              ADMINISTRATION
            </span>

            <h1>
              Good evening, Administrator
            </h1>

            <p>
              Manage your teacher
              preparation and
              counseling program.
            </p>

          </div>

          <div className="admin-header-actions">

            <button
              className="notification-button"
              onClick={() =>
                setActiveSection(
                  "counseling"
                )
              }
            >

              <Bell size={19} />

              {pendingRequests >
                0 && (
                <span>
                  {pendingRequests}
                </span>
              )}

            </button>

            <div className="admin-header-profile">

              <div className="admin-header-avatar">
                F
              </div>

              <div>

                <strong>
                  Administrator
                </strong>

                <span>
                  Platform Owner
                </span>

              </div>

            </div>

          </div>

        </header>

        {/* =================================================
            STATISTICS
        ================================================= */}

        <section className="admin-stats">

          <div className="admin-stat-card">

            <div className="admin-stat-icon blue">
              <Users size={21} />
            </div>

            <div>

              <span>
                Total Trainees
              </span>

              <strong>
                0
              </strong>

              <small>
                No registered
                trainees
              </small>

            </div>

          </div>

          <div className="admin-stat-card">

            <div className="admin-stat-icon orange">
              <UserPlus
                size={21}
              />
            </div>

            <div>

              <span>
                New Applications
              </span>

              <strong>
                0
              </strong>

              <small>
                Awaiting review
              </small>

            </div>

          </div>

          <div className="admin-stat-card">

            <div className="admin-stat-icon green">
              <CalendarDays
                size={21}
              />
            </div>

            <div>

              <span>
                Pending Counseling
              </span>

              <strong>
                {pendingRequests}
              </strong>

              <small>
                Requests awaiting
                review
              </small>

            </div>

          </div>

          {/* REVENUE CARD */}

          <button
            className="admin-stat-card payment-stat-card"
            onClick={openPayments}
          >

            <div className="admin-stat-icon purple">
              <CreditCard
                size={21}
              />
            </div>

            <div>

              <span>
                Revenue
              </span>

              <strong>
                View
              </strong>

              <small>
                Open Payments &
                Revenue
              </small>

            </div>

            <ArrowRight
              size={17}
            />

          </button>

        </section>

        {/* =================================================
            COUNSELING MANAGEMENT
        ================================================= */}

        <section className="admin-panel counseling-management">

          <div className="panel-header">

            <div>

              <span>
                COUNSELING MANAGEMENT
              </span>

              <h2>
                Counseling Requests
              </h2>

            </div>

            <button
              onClick={
                loadRequests
              }
              disabled={loading}
            >

              <RefreshCw
                size={15}
                className={
                  loading
                    ? "spinning"
                    : ""
                }
              />

              Refresh

            </button>

          </div>

          {/* SEARCH */}

          <div className="request-toolbar">

            <div className="search-box">

              <Search size={16} />

              <input
                type="text"
                placeholder="Search trainee, email or topic..."
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(
                    e.target.value
                  )
                }
              />

            </div>

          </div>

          {/* ERROR */}

          {error && (
            <div className="admin-error">
              {error}
            </div>
          )}

          {/* LOADING */}

          {loading ? (

            <div className="empty-state">

              <RefreshCw
                size={27}
                className="spinning"
              />

              <h3>
                Loading requests...
              </h3>

              <p>
                Connecting to the
                counseling database.
              </p>

            </div>

          ) : filteredRequests.length ===
            0 ? (

            <div className="empty-state">

              <div className="empty-icon">
                <CalendarDays
                  size={25}
                />
              </div>

              <h3>
                No counseling
                requests
              </h3>

              <p>
                When a young person
                submits a counseling
                request, it will
                appear here.
              </p>

            </div>

          ) : (

            <div className="requests-list">

              {filteredRequests.map(
                (request) => (

                  <div
                    className="counseling-request"
                    key={
                      request.id
                    }
                  >

                    <div className="request-person">

                      <div className="request-avatar">

                        {request.fullname
                          ?.charAt(
                            0
                          )
                          .toUpperCase()}

                      </div>

                      <div>

                        <strong>
                          {
                            request.fullname
                          }
                        </strong>

                        <span>
                          {
                            request.email
                          }
                        </span>

                      </div>

                    </div>

                    <div className="request-topic">

                      <span>
                        COUNSELING TOPIC
                      </span>

                      <strong>
                        {
                          request.topic
                        }
                      </strong>

                    </div>

                    <div className="request-date">

                      <span>
                        PREFERRED SESSION
                      </span>

                      <strong>
                        {formatDate(
                          request.preferred_date
                        )}
                      </strong>

                      <small>
                        {formatTime(
                          request.preferred_time
                        )}
                      </small>

                    </div>

                    <div className="request-status">

                      {request.status ===
                        "Pending" && (

                        <span className="status pending">

                          <Clock
                            size={13}
                          />

                          Pending

                        </span>

                      )}

                      {request.status ===
                        "Accepted" && (

                        <span className="status accepted">

                          <CheckCircle
                            size={13}
                          />

                          Accepted

                        </span>

                      )}

                      {request.status ===
                        "Rejected" && (

                        <span className="status rejected">

                          <XCircle
                            size={13}
                          />

                          Rejected

                        </span>

                      )}

                    </div>

                    <div className="request-actions">

                      <button
                        className="view-button"
                        onClick={() =>
                          handleView(
                            request
                          )
                        }
                      >

                        <Eye
                          size={15}
                        />

                        View

                      </button>

                      {request.status ===
                        "Pending" && (

                        <>

                          <button
                            className="accept-button"
                            onClick={() =>
                              handleAccept(
                                request.id
                              )
                            }
                          >

                            <CheckCircle
                              size={15}
                            />

                            Accept

                          </button>

                          <button
                            className="reject-button"
                            onClick={() =>
                              handleReject(
                                request.id
                              )
                            }
                          >

                            <XCircle
                              size={15}
                            />

                            Reject

                          </button>

                        </>

                      )}

                    </div>

                  </div>

                )
              )}

            </div>

          )}

        </section>

        {/* =================================================
            LOWER CONTENT
        ================================================= */}

        <section className="admin-content-grid">

          {/* UPCOMING SESSIONS */}

          <div className="admin-panel">

            <div className="panel-header">

              <div>

                <span>
                  COUNSELING CALENDAR
                </span>

                <h2>
                  Upcoming Sessions
                </h2>

              </div>

            </div>

            {acceptedRequests ===
            0 ? (

              <div className="empty-state">

                <div className="empty-icon">
                  <CalendarDays
                    size={25}
                  />
                </div>

                <h3>
                  No confirmed
                  sessions
                </h3>

                <p>
                  Accepted counseling
                  sessions will
                  appear here.
                </p>

              </div>

            ) : (

              <div className="session-message">

                <CheckCircle
                  size={22}
                />

                <div>

                  <strong>
                    {
                      acceptedRequests
                    }{" "}
                    accepted
                    counseling
                    request
                    {acceptedRequests !==
                    1
                      ? "s"
                      : ""}
                  </strong>

                  <span>
                    These requests
                    can now be
                    scheduled for
                    counseling.
                  </span>

                </div>

              </div>

            )}

          </div>

          {/* PROGRAM OVERVIEW */}

          <div className="admin-panel">

            <div className="panel-header">

              <div>

                <span>
                  PROGRAM OVERVIEW
                </span>

                <h2>
                  Teacher Preparation
                </h2>

              </div>

            </div>

            <div className="program-overview">

              <div className="overview-item">

                <strong>
                  0
                </strong>

                <span>
                  Active Trainees
                </span>

              </div>

              <div className="overview-item">

                <strong>
                  {
                    pendingRequests
                  }
                </strong>

                <span>
                  Pending
                </span>

              </div>

              <div className="overview-item">

                <strong>
                  {
                    acceptedRequests
                  }
                </strong>

                <span>
                  Accepted
                </span>

              </div>

            </div>

            <div className="program-progress">

              <div className="progress-heading">

                <span>
                  Program Activity
                </span>

                <strong>
                  {requests.length >
                  0
                    ? Math.round(
                        (acceptedRequests /
                          requests.length) *
                          100
                      )
                    : 0}
                  %
                </strong>

              </div>

              <div className="progress-bar">

                <div
                  style={{
                    width: `${
                      requests.length >
                      0
                        ? Math.round(
                            (acceptedRequests /
                              requests.length) *
                              100
                          )
                        : 0
                    }%`,
                  }}
                />

              </div>

            </div>

          </div>

        </section>

        {/* =================================================
            QUICK ACTIONS
        ================================================= */}

        <section className="quick-actions">

          <h2>
            Quick Actions
          </h2>

          <div className="quick-grid">

            <button
              onClick={() =>
                setActiveSection(
                  "counseling"
                )
              }
            >

              <CalendarDays
                size={20}
              />

              <div>

                <strong>
                  Manage Counseling
                </strong>

                <span>
                  Review counseling
                  requests
                </span>

              </div>

            </button>

            <button
              onClick={() =>
                setActiveSection(
                  "trainees"
                )
              }
            >

              <Users size={20} />

              <div>

                <strong>
                  Manage Trainees
                </strong>

                <span>
                  View registered
                  trainees
                </span>

              </div>

            </button>

            <button
              onClick={() =>
                setActiveSection(
                  "messages"
                )
              }
            >

              <MessageCircle
                size={20}
              />

              <div>

                <strong>
                  Send Message
                </strong>

                <span>
                  Contact your
                  trainees
                </span>

              </div>

            </button>

            {/* PAYMENTS QUICK ACTION */}

            <button
              className="payment-quick-action"
              onClick={
                openPayments
              }
            >

              <CreditCard
                size={20}
              />

              <div>

                <strong>
                  Payments &
                  Revenue
                </strong>

                <span>
                  Manage payments
                  and earnings
                </span>

              </div>

              <ArrowRight
                size={17}
              />

            </button>

            <button
              onClick={() =>
                setActiveSection(
                  "reports"
                )
              }
            >

              <BarChart3
                size={20}
              />

              <div>

                <strong>
                  View Reports
                </strong>

                <span>
                  Analyze program
                  performance
                </span>

              </div>

            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default AdminDashboard;