import React, { useEffect, useState } from "react";
import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import {
  ArrowLeft,
  GraduationCap,
  CalendarDays,
  Clock,
  User,
  Mail,
  MessageCircle,
  CreditCard,
  Video,
  MapPin,
  Save,
} from "lucide-react";

import "./ManageCounseling.css";

function ManageCounseling() {
  const navigate = useNavigate();

  const [searchParams] =
    useSearchParams();

  const requestId =
    searchParams.get("id");

  const [request, setRequest] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");

  const [form, setForm] = useState({
    fee: "",
    meetingType: "Online",
    confirmedDate: "",
    confirmedTime: "",
    meetingLink: "",
    location: "",
    adminNotes: "",
  });

  /* ==========================================
     LOAD REQUEST
  ========================================== */

  useEffect(() => {
    if (!requestId) {
      setError(
        "No counseling request was selected."
      );

      setLoading(false);

      return;
    }

    loadRequest();
  }, [requestId]);

  const loadRequest = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `http://localhost:5000/api/counseling/${requestId}`
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Could not load request."
        );
      }

      setRequest(data.request);

      setForm({
        fee:
          data.request.counseling_fee ||
          "",

        meetingType:
          data.request.meeting_type ||
          "Online",

        confirmedDate:
          data.request.confirmed_date ||
          "",

        confirmedTime:
          data.request.confirmed_time ||
          "",

        meetingLink:
          data.request.meeting_link ||
          "",

        location:
          data.request.location ||
          "",

        adminNotes:
          data.request.admin_notes ||
          "",
      });
    } catch (err) {
      console.error(err);

      setError(
        err.message ||
          "Unable to load request."
      );
    } finally {
      setLoading(false);
    }
  };

  /* ==========================================
     CHANGE FORM
  ========================================== */

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  /* ==========================================
     SAVE
  ========================================== */

  const handleSave = async (e) => {
    e.preventDefault();

    setError("");

    if (!form.fee) {
      setError(
        "Please enter the counseling fee."
      );
      return;
    }

    if (!form.confirmedDate) {
      setError(
        "Please choose the counseling date."
      );
      return;
    }

    if (!form.confirmedTime) {
      setError(
        "Please choose the counseling time."
      );
      return;
    }

    if (
      form.meetingType === "Online" &&
      !form.meetingLink
    ) {
      setError(
        "Please enter the online meeting link."
      );
      return;
    }

    if (
      form.meetingType === "In Person" &&
      !form.location
    ) {
      setError(
        "Please enter the counseling location."
      );
      return;
    }

    try {
      setSaving(true);

      const response = await fetch(
        `http://localhost:5000/api/counseling/${requestId}/schedule`,
        {
          method: "PUT",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            fee: form.fee,
            meetingType:
              form.meetingType,
            confirmedDate:
              form.confirmedDate,
            confirmedTime:
              form.confirmedTime,
            meetingLink:
              form.meetingLink,
            location:
              form.location,
            adminNotes:
              form.adminNotes,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Could not save session."
        );
      }

      alert(
        "Counseling session scheduled successfully."
      );

      navigate("/admin");
    } catch (err) {
      console.error(err);

      setError(
        err.message ||
          "Could not save session."
      );
    } finally {
      setSaving(false);
    }
  };

  /* ==========================================
     LOADING
  ========================================== */

  if (loading) {
    return (
      <div className="manage-loading">
        Loading counseling request...
      </div>
    );
  }

  /* ==========================================
     ERROR
  ========================================== */

  if (!request) {
    return (
      <div className="manage-error">
        <h2>
          Unable to open request
        </h2>

        <p>
          {error}
        </p>

        <button
          onClick={() =>
            navigate("/admin")
          }
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  /* ==========================================
     DATE
  ========================================== */

  const formatDate = (date) => {
    if (!date) return "-";

    const value =
      new Date(date);

    if (
      Number.isNaN(
        value.getTime()
      )
    ) {
      return date;
    }

    return value.toLocaleDateString(
      "en-GB",
      {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }
    );
  };

  return (
    <div className="manage-page">

      {/* HEADER */}

      <header className="manage-header">

        <button
          className="back-button"
          onClick={() =>
            navigate("/admin")
          }
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="manage-brand">

          <div className="manage-logo">
            <GraduationCap
              size={22}
            />
          </div>

          <div>
            <strong>
              TeachMentor
            </strong>

            <span>
              Counseling Management
            </span>
          </div>

        </div>

      </header>

      {/* MAIN */}

      <main className="manage-main">

        <div className="manage-title">

          <span>
            COUNSELING MANAGEMENT
          </span>

          <h1>
            Manage Counseling Request
          </h1>

          <p>
            Review the trainee's request
            and schedule the session.
          </p>

        </div>

        {error && (
          <div className="manage-alert">
            {error}
          </div>
        )}

        <div className="manage-grid">

          {/* REQUEST */}

          <section className="manage-card">

            <div className="manage-card-header">

              <div className="card-icon">
                <MessageCircle
                  size={20}
                />
              </div>

              <div>
                <h2>
                  Request Details
                </h2>

                <span>
                  Information submitted
                  by trainee
                </span>
              </div>

            </div>

            <div className="detail-list">

              <div className="detail-item">

                <User size={17} />

                <div>
                  <span>
                    TRAINEE
                  </span>

                  <strong>
                    {request.fullname}
                  </strong>
                </div>

              </div>

              <div className="detail-item">

                <Mail size={17} />

                <div>
                  <span>
                    EMAIL
                  </span>

                  <strong>
                    {request.email}
                  </strong>
                </div>

              </div>

              <div className="detail-item">

                <GraduationCap
                  size={17}
                />

                <div>
                  <span>
                    COUNSELING TOPIC
                  </span>

                  <strong>
                    {request.topic}
                  </strong>
                </div>

              </div>

              <div className="detail-item">

                <CalendarDays
                  size={17}
                />

                <div>
                  <span>
                    PREFERRED DATE
                  </span>

                  <strong>
                    {formatDate(
                      request.preferred_date
                    )}
                  </strong>
                </div>

              </div>

              <div className="detail-item">

                <Clock size={17} />

                <div>
                  <span>
                    PREFERRED TIME
                  </span>

                  <strong>
                    {String(
                      request.preferred_time ||
                        ""
                    ).substring(0, 5)}
                  </strong>
                </div>

              </div>

            </div>

            <div className="message-box">

              <span>
                TRAINEE MESSAGE
              </span>

              <p>
                {request.message}
              </p>

            </div>

          </section>

          {/* SESSION */}

          <section className="manage-card">

            <div className="manage-card-header">

              <div className="card-icon green">
                <CalendarDays
                  size={20}
                />
              </div>

              <div>
                <h2>
                  Session Details
                </h2>

                <span>
                  Set the final counseling
                  information
                </span>
              </div>

            </div>

            <form
              onSubmit={handleSave}
            >

              {/* FEE */}

              <div className="form-group">

                <label>
                  Counseling Fee
                </label>

                <div className="input-with-icon">

                  <CreditCard
                    size={17}
                  />

                  <input
                    type="number"
                    name="fee"
                    min="0"
                    value={form.fee}
                    onChange={
                      handleChange
                    }
                    placeholder="5000"
                  />

                  <span>
                    FCFA
                  </span>

                </div>

              </div>

              {/* MEETING */}

              <div className="form-group">

                <label>
                  Meeting Type
                </label>

                <div className="meeting-options">

                  <button
                    type="button"
                    className={
                      form.meetingType ===
                      "Online"
                        ? "meeting-option active"
                        : "meeting-option"
                    }
                    onClick={() =>
                      setForm({
                        ...form,
                        meetingType:
                          "Online",
                      })
                    }
                  >
                    <Video size={17} />
                    Online
                  </button>

                  <button
                    type="button"
                    className={
                      form.meetingType ===
                      "In Person"
                        ? "meeting-option active"
                        : "meeting-option"
                    }
                    onClick={() =>
                      setForm({
                        ...form,
                        meetingType:
                          "In Person",
                      })
                    }
                  >
                    <MapPin size={17} />
                    In Person
                  </button>

                </div>

              </div>

              {/* DATE TIME */}

              <div className="form-row">

                <div className="form-group">

                  <label>
                    Confirmed Date
                  </label>

                  <input
                    type="date"
                    name="confirmedDate"
                    value={
                      form.confirmedDate
                    }
                    onChange={
                      handleChange
                    }
                  />

                </div>

                <div className="form-group">

                  <label>
                    Confirmed Time
                  </label>

                  <input
                    type="time"
                    name="confirmedTime"
                    value={
                      form.confirmedTime
                    }
                    onChange={
                      handleChange
                    }
                  />

                </div>

              </div>

              {/* ONLINE */}

              {form.meetingType ===
                "Online" && (
                <div className="form-group">

                  <label>
                    Meeting Link
                  </label>

                  <input
                    type="url"
                    name="meetingLink"
                    value={
                      form.meetingLink
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="https://meet.google.com/..."
                  />

                </div>
              )}

              {/* LOCATION */}

              {form.meetingType ===
                "In Person" && (
                <div className="form-group">

                  <label>
                    Meeting Location
                  </label>

                  <input
                    type="text"
                    name="location"
                    value={
                      form.location
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="Counseling office"
                  />

                </div>
              )}

              {/* NOTES */}

              <div className="form-group">

                <label>
                  Admin Notes
                </label>

                <textarea
                  name="adminNotes"
                  value={
                    form.adminNotes
                  }
                  onChange={
                    handleChange
                  }
                  rows="4"
                  placeholder="Additional instructions..."
                />

              </div>

              <button
                className="save-session"
                type="submit"
                disabled={saving}
              >

                <Save size={17} />

                {saving
                  ? "Saving..."
                  : "Confirm Counseling Session"}

              </button>

            </form>

          </section>

        </div>

      </main>

    </div>
  );
}

export default ManageCounseling;