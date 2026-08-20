import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CreditCard,
  DollarSign,
  Clock,
  CheckCircle,
  Search,
  RefreshCw,
  TrendingUp,
  Users,
  CalendarDays,
  GraduationCap,
  LogOut,
  LayoutDashboard,
  UserPlus,
  MessageCircle,
  BarChart3,
  Settings,
  Receipt,
} from "lucide-react";

import "./AdminPayments.css";

function AdminPayments() {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] =
    useState("");

  const [filter, setFilter] =
    useState("All");

  /*
    We are keeping the payment list empty
    for now because payments have not yet
    been connected to the database.
  */

  const payments = [];

  const filteredPayments =
    payments.filter((payment) => {
      const matchesSearch =
        payment.name
          ?.toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          ) ||
        payment.email
          ?.toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          ) ||
        payment.reference
          ?.toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );

      const matchesFilter =
        filter === "All" ||
        payment.status === filter;

      return (
        matchesSearch &&
        matchesFilter
      );
    });

  return (
    <div className="admin-payments-page">

      {/* =========================================
          SIDEBAR
      ========================================= */}

      <aside className="payments-sidebar">

        <div className="payments-brand">

          <div className="payments-logo">
            <GraduationCap size={24} />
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

        <div className="payments-profile">

          <div className="payments-avatar">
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

        <nav className="payments-nav">

          <button
            onClick={() =>
              navigate("/admin")
            }
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>

          <button
            onClick={() =>
              navigate("/admin")
            }
          >
            <UserPlus size={18} />
            Applications
          </button>

          <button
            onClick={() =>
              navigate("/admin")
            }
          >
            <Users size={18} />
            Trainees
          </button>

          <button
            onClick={() =>
              navigate("/admin")
            }
          >
            <CalendarDays size={18} />
            Counseling
          </button>

          <button
            onClick={() =>
              navigate("/admin")
            }
          >
            <MessageCircle size={18} />
            Messages
          </button>

          <button className="active">
            <CreditCard size={18} />
            Payments
          </button>

          <button
            onClick={() =>
              navigate("/admin")
            }
          >
            <BarChart3 size={18} />
            Reports
          </button>

          <button
            onClick={() =>
              navigate("/admin")
            }
          >
            <Settings size={18} />
            Settings
          </button>

        </nav>

        <button
          className="payments-logout"
          onClick={() =>
            navigate("/")
          }
        >
          <LogOut size={18} />
          Logout
        </button>

      </aside>

      {/* =========================================
          MAIN CONTENT
      ========================================= */}

      <main className="payments-main">

        {/* HEADER */}

        <header className="payments-header">

          <div>

            <button
              className="back-button"
              onClick={() =>
                navigate("/admin")
              }
            >
              <ArrowLeft size={17} />
              Back to Dashboard
            </button>

            <span className="payments-label">
              FINANCIAL MANAGEMENT
            </span>

            <h1>
              Payments & Revenue
            </h1>

            <p>
              Track counseling payments,
              revenue and financial
              activity.
            </p>

          </div>

          <div className="payments-header-user">

            <div className="payments-header-avatar">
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

        </header>

        {/* =========================================
            REVENUE CARDS
        ========================================= */}

        <section className="payment-stat-grid">

          {/* TOTAL REVENUE */}

          <div className="payment-stat-card">

            <div className="payment-stat-icon purple">
              <DollarSign size={22} />
            </div>

            <div>
              <span>
                Total Revenue
              </span>

              <strong>
                0 FCFA
              </strong>

              <small>
                All-time revenue
              </small>
            </div>

          </div>

          {/* THIS MONTH */}

          <div className="payment-stat-card">

            <div className="payment-stat-icon blue">
              <TrendingUp size={22} />
            </div>

            <div>
              <span>
                This Month
              </span>

              <strong>
                0 FCFA
              </strong>

              <small>
                August 2026
              </small>
            </div>

          </div>

          {/* COMPLETED */}

          <div className="payment-stat-card">

            <div className="payment-stat-icon green">
              <CheckCircle size={22} />
            </div>

            <div>
              <span>
                Completed
              </span>

              <strong>
                0
              </strong>

              <small>
                Successful payments
              </small>
            </div>

          </div>

          {/* PENDING */}

          <div className="payment-stat-card">

            <div className="payment-stat-icon orange">
              <Clock size={22} />
            </div>

            <div>
              <span>
                Pending
              </span>

              <strong>
                0
              </strong>

              <small>
                Awaiting payment
              </small>
            </div>

          </div>

        </section>

        {/* =========================================
            PAYMENT OVERVIEW
        ========================================= */}

        <section className="payment-overview-grid">

          <div className="payment-panel">

            <div className="payment-panel-header">

              <div>

                <span>
                  REVENUE OVERVIEW
                </span>

                <h2>
                  Monthly Revenue
                </h2>

              </div>

              <TrendingUp
                size={20}
              />

            </div>

            <div className="revenue-placeholder">

              <div className="revenue-chart-icon">
                <BarChart3
                  size={35}
                />
              </div>

              <h3>
                No revenue data yet
              </h3>

              <p>
                Revenue statistics will
                appear here once trainees
                begin paying for counseling
                sessions.
              </p>

            </div>

          </div>

          <div className="payment-panel">

            <div className="payment-panel-header">

              <div>

                <span>
                  PAYMENT SUMMARY
                </span>

                <h2>
                  Financial Activity
                </h2>

              </div>

              <Receipt size={20} />

            </div>

            <div className="financial-summary">

              <div>
                <span>
                  Counseling Fees
                </span>

                <strong>
                  0 FCFA
                </strong>
              </div>

              <div>
                <span>
                  Platform Earnings
                </span>

                <strong>
                  0 FCFA
                </strong>
              </div>

              <div>
                <span>
                  Pending Amount
                </span>

                <strong>
                  0 FCFA
                </strong>
              </div>

              <div>
                <span>
                  Refunds
                </span>

                <strong>
                  0 FCFA
                </strong>
              </div>

            </div>

          </div>

        </section>

        {/* =========================================
            PAYMENT HISTORY
        ========================================= */}

        <section className="payment-panel payment-history">

          <div className="payment-panel-header">

            <div>

              <span>
                TRANSACTION HISTORY
              </span>

              <h2>
                Payments
              </h2>

            </div>

            <button
              className="refresh-payments"
              onClick={() =>
                window.location.reload()
              }
            >
              <RefreshCw size={15} />
              Refresh
            </button>

          </div>

          {/* TOOLBAR */}

          <div className="payments-toolbar">

            <div className="payment-search">

              <Search size={17} />

              <input
                type="text"
                placeholder="Search name, email or reference..."
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(
                    e.target.value
                  )
                }
              />

            </div>

            <select
              value={filter}
              onChange={(e) =>
                setFilter(
                  e.target.value
                )
              }
            >
              <option value="All">
                All Payments
              </option>

              <option value="Completed">
                Completed
              </option>

              <option value="Pending">
                Pending
              </option>

              <option value="Failed">
                Failed
              </option>

            </select>

          </div>

          {/* EMPTY STATE */}

          {filteredPayments.length ===
          0 ? (

            <div className="payments-empty">

              <div className="payments-empty-icon">
                <CreditCard
                  size={28}
                />
              </div>

              <h3>
                No payments yet
              </h3>

              <p>
                When young individuals
                pay for counseling,
                their transactions will
                appear here.
              </p>

              <button
                onClick={() =>
                  navigate(
                    "/admin"
                  )
                }
              >
                View Counseling
              </button>

            </div>

          ) : (

            <div className="payments-table-wrapper">

              <table>

                <thead>

                  <tr>

                    <th>
                      Trainee
                    </th>

                    <th>
                      Reference
                    </th>

                    <th>
                      Amount
                    </th>

                    <th>
                      Date
                    </th>

                    <th>
                      Status
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {filteredPayments.map(
                    (payment) => (

                      <tr
                        key={
                          payment.id
                        }
                      >

                        <td>
                          <strong>
                            {
                              payment.name
                            }
                          </strong>

                          <span>
                            {
                              payment.email
                            }
                          </span>
                        </td>

                        <td>
                          {
                            payment.reference
                          }
                        </td>

                        <td>
                          {
                            payment.amount
                          }{" "}
                          FCFA
                        </td>

                        <td>
                          {
                            payment.date
                          }
                        </td>

                        <td>

                          <span
                            className={`payment-status ${payment.status?.toLowerCase()}`}
                          >
                            {
                              payment.status
                            }
                          </span>

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>

          )}

        </section>

        {/* =========================================
            BUSINESS MODEL
        ========================================= */}

        <section className="payment-business-info">

          <div className="business-icon">
            <GraduationCap
              size={24}
            />
          </div>

          <div>

            <span>
              TEACHMENTOR BUSINESS MODEL
            </span>

            <h2>
              Counseling Revenue
            </h2>

            <p>
              Young individuals pay a
              counseling fee to receive
              professional guidance about
              entering the private teaching
              system. The platform owner
              manages the counseling
              service and receives revenue
              from completed sessions.
            </p>

          </div>

        </section>

      </main>

    </div>
  );
}

export default AdminPayments;