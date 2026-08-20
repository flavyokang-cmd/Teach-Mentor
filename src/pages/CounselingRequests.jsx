import React, { useEffect, useState } from "react";

const SERVICES = [
  {
    name: "Registration",
    price: 2000,
  },
  {
    name: "Individual Counseling",
    price: 5000,
  },
  {
    name: "1-Month Mentorship",
    price: 15000,
  },
  {
    name: "Full Teacher Preparation Program",
    price: 30000,
  },
  {
    name: "Mock Interview + Preparation",
    price: 10000,
  },
  {
    name: "Certificate",
    price: 5000,
  },
];

function CounselingRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [scheduleRequest, setScheduleRequest] = useState(null);
  const [selectedService, setSelectedService] = useState(
    "Individual Counseling"
  );
  const [meetingType, setMeetingType] = useState("Online");
  const [confirmedDate, setConfirmedDate] = useState("");
  const [confirmedTime, setConfirmedTime] = useState("");
  const [meetingLink, setMeetingLink] = useState("");
  const [location, setLocation] = useState("");
  const [adminNotes, setAdminNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const selectedPrice =
    SERVICES.find(
      (service) => service.name === selectedService
    )?.price || 0;

  const formatPrice = (amount) => {
    return `${Number(amount).toLocaleString()} XAF`;
  };

  const loadRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/counseling"
      );

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(
          data.message ||
            "Could not retrieve counseling requests."
        );
      }

      setRequests(data.requests || []);
    } catch (err) {
      console.error(err);

      setError(
        err.message ||
          "Unable to connect to the TeachMentor server."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const acceptRequest = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/counseling/${id}/accept`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(
          data.message || "Could not accept request."
        );
      }

      alert("Counseling request accepted successfully.");

      loadRequests();
    } catch (err) {
      alert(err.message);
    }
  };

  const rejectRequest = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/counseling/${id}/reject`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(
          data.message || "Could not reject request."
        );
      }

      alert("Counseling request rejected.");

      loadRequests();
    } catch (err) {
      alert(err.message);
    }
  };

  const openSchedule = (request) => {
    setScheduleRequest(request);

    setSelectedService("Individual Counseling");
    setMeetingType(request.meeting_type || "Online");
    setConfirmedDate("");
    setConfirmedTime("");
    setMeetingLink("");
    setLocation("");
    setAdminNotes("");
  };

  const closeSchedule = () => {
    setScheduleRequest(null);
  };

  const scheduleSession = async (e) => {
    e.preventDefault();

    if (!scheduleRequest) return;

    if (!confirmedDate || !confirmedTime) {
      alert("Please select the confirmed date and time.");
      return;
    }

    if (meetingType === "Online" && !meetingLink) {
      alert("Please enter the online meeting link.");
      return;
    }

    if (meetingType === "In Person" && !location) {
      alert("Please enter the meeting location.");
      return;
    }

    try {
      setSaving(true);

      const response = await fetch(
        `http://localhost:5000/api/counseling/${scheduleRequest.id}/schedule`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fee: selectedPrice,
            meetingType,
            confirmedDate,
            confirmedTime,
            meetingLink:
              meetingType === "Online"
                ? meetingLink
                : "",
            location:
              meetingType === "In Person"
                ? location
                : "",
            adminNotes,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(
          data.message ||
            "Could not schedule counseling session."
        );
      }

      alert(
        `Session scheduled successfully.\nAmount: ${formatPrice(
          selectedPrice
        )}`
      );

      closeSchedule();
      loadRequests();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
        padding: "30px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "1150px",
          margin: "0 auto",
        }}
      >
        {/* HEADER */}

        <div
          style={{
            background: "#ffffff",
            padding: "25px",
            borderRadius: "16px",
            boxShadow:
              "0 5px 20px rgba(0,0,0,0.08)",
            marginBottom: "25px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "15px",
            }}
          >
            <div>
              <h1
                style={{
                  margin: 0,
                  color: "#172033",
                }}
              >
                Counseling Requests
              </h1>

              <p
                style={{
                  color: "#667085",
                }}
              >
                Manage teacher counseling requests,
                appointments and sessions.
              </p>
            </div>

            <button
              onClick={loadRequests}
              style={{
                border: "none",
                background: "#2563eb",
                color: "#ffffff",
                padding: "12px 18px",
                borderRadius: "9px",
                cursor: "pointer",
                fontWeight: "700",
              }}
            >
              ↻ Refresh Requests
            </button>
          </div>
        </div>

        {/* LOADING */}

        {loading && (
          <div
            style={{
              background: "#ffffff",
              padding: "40px",
              borderRadius: "16px",
              textAlign: "center",
            }}
          >
            Loading counseling requests...
          </div>
        )}

        {/* ERROR */}

        {!loading && error && (
          <div
            style={{
              background: "#fff1f2",
              color: "#be123c",
              padding: "20px",
              borderRadius: "12px",
            }}
          >
            <strong>Error</strong>
            <p>{error}</p>
          </div>
        )}

        {/* EMPTY */}

        {!loading &&
          !error &&
          requests.length === 0 && (
            <div
              style={{
                background: "#ffffff",
                padding: "40px",
                borderRadius: "16px",
                textAlign: "center",
              }}
            >
              <h2>No Counseling Requests</h2>
            </div>
          )}

        {/* REQUESTS */}

        {!loading &&
          !error &&
          requests.map((request) => (
            <div
              key={request.id}
              style={{
                background: "#ffffff",
                padding: "25px",
                borderRadius: "16px",
                boxShadow:
                  "0 4px 15px rgba(0,0,0,0.07)",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "10px",
                }}
              >
                <div>
                  <h2
                    style={{
                      margin: 0,
                      color: "#172033",
                    }}
                  >
                    {request.fullname}
                  </h2>

                  <p
                    style={{
                      color: "#667085",
                    }}
                  >
                    {request.email}
                  </p>
                </div>

                <strong
                  style={{
                    padding: "8px 14px",
                    borderRadius: "20px",
                    background:
                      request.status === "Accepted"
                        ? "#dcfce7"
                        : request.status ===
                          "Rejected"
                        ? "#fee2e2"
                        : "#fef3c7",
                    color:
                      request.status === "Accepted"
                        ? "#166534"
                        : request.status ===
                          "Rejected"
                        ? "#991b1b"
                        : "#92400e",
                  }}
                >
                  {request.status}
                </strong>
              </div>

              <hr />

              <p>
                <strong>Topic:</strong>{" "}
                {request.topic}
              </p>

              <p>
                <strong>Preferred Date:</strong>{" "}
                {request.preferred_date
                  ? new Date(
                      request.preferred_date
                    ).toLocaleDateString()
                  : "Not provided"}
              </p>

              <p>
                <strong>Preferred Time:</strong>{" "}
                {request.preferred_time ||
                  "Not provided"}
              </p>

              <p>
                <strong>Meeting Type:</strong>{" "}
                {request.meeting_type ||
                  "Not selected"}
              </p>

              <p>
                <strong>Counseling Fee:</strong>{" "}
                {formatPrice(
                  request.counseling_fee || 0
                )}
              </p>

              <div
                style={{
                  background: "#f8fafc",
                  padding: "15px",
                  borderRadius: "10px",
                  marginTop: "15px",
                }}
              >
                <strong>Student Message</strong>

                <p>{request.message}</p>
              </div>

              {/* BUTTONS */}

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  marginTop: "20px",
                  flexWrap: "wrap",
                }}
              >
                <button
                  onClick={() =>
                    acceptRequest(request.id)
                  }
                  style={{
                    border: "none",
                    background: "#16a34a",
                    color: "#ffffff",
                    padding: "11px 18px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "700",
                  }}
                >
                  ✓ Accept
                </button>

                <button
                  onClick={() =>
                    rejectRequest(request.id)
                  }
                  style={{
                    border: "none",
                    background: "#dc2626",
                    color: "#ffffff",
                    padding: "11px 18px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "700",
                  }}
                >
                  ✕ Reject
                </button>

                <button
                  onClick={() =>
                    openSchedule(request)
                  }
                  style={{
                    border: "none",
                    background: "#7c3aed",
                    color: "#ffffff",
                    padding: "11px 18px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "700",
                  }}
                >
                  📅 Schedule Session
                </button>
              </div>
            </div>
          ))}
      </div>

      {/* SCHEDULE MODAL */}

      {scheduleRequest && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "20px",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#ffffff",
              width: "100%",
              maxWidth: "600px",
              maxHeight: "90vh",
              overflowY: "auto",
              borderRadius: "18px",
              padding: "30px",
            }}
          >
            <h2
              style={{
                marginTop: 0,
              }}
            >
              Schedule Counseling Session
            </h2>

            <p>
              Student:{" "}
              <strong>
                {scheduleRequest.fullname}
              </strong>
            </p>

            {/* SERVICE */}

            <label>
              <strong>Service</strong>
            </label>

            <select
              value={selectedService}
              onChange={(e) =>
                setSelectedService(e.target.value)
              }
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "8px",
                marginBottom: "18px",
                borderRadius: "8px",
                border: "1px solid #d1d5db",
              }}
            >
              {SERVICES.map((service) => (
                <option
                  key={service.name}
                  value={service.name}
                >
                  {service.name} —{" "}
                  {formatPrice(service.price)}
                </option>
              ))}
            </select>

            {/* PRICE */}

            <div
              style={{
                background: "#eff6ff",
                border: "1px solid #bfdbfe",
                padding: "18px",
                borderRadius: "12px",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  color: "#64748b",
                  fontSize: "14px",
                }}
              >
                Amount Student Must Pay
              </div>

              <div
                style={{
                  color: "#1d4ed8",
                  fontSize: "28px",
                  fontWeight: "800",
                  marginTop: "5px",
                }}
              >
                {formatPrice(selectedPrice)}
              </div>
            </div>

            <form onSubmit={scheduleSession}>
              {/* MEETING TYPE */}

              <label>
                <strong>Meeting Type</strong>
              </label>

              <select
                value={meetingType}
                onChange={(e) =>
                  setMeetingType(e.target.value)
                }
                style={{
                  width: "100%",
                  padding: "12px",
                  marginTop: "8px",
                  marginBottom: "18px",
                  borderRadius: "8px",
                  border:
                    "1px solid #d1d5db",
                }}
              >
                <option value="Online">
                  Online
                </option>

                <option value="In Person">
                  In Person
                </option>
              </select>

              {/* DATE */}

              <label>
                <strong>Confirmed Date</strong>
              </label>

              <input
                type="date"
                value={confirmedDate}
                onChange={(e) =>
                  setConfirmedDate(
                    e.target.value
                  )
                }
                style={{
                  width: "100%",
                  padding: "12px",
                  marginTop: "8px",
                  marginBottom: "18px",
                  borderRadius: "8px",
                  border:
                    "1px solid #d1d5db",
                }}
              />

              {/* TIME */}

              <label>
                <strong>Confirmed Time</strong>
              </label>

              <input
                type="time"
                value={confirmedTime}
                onChange={(e) =>
                  setConfirmedTime(
                    e.target.value
                  )
                }
                style={{
                  width: "100%",
                  padding: "12px",
                  marginTop: "8px",
                  marginBottom: "18px",
                  borderRadius: "8px",
                  border:
                    "1px solid #d1d5db",
                }}
              />

              {/* ONLINE */}

              {meetingType === "Online" && (
                <>
                  <label>
                    <strong>
                      Meeting Link
                    </strong>
                  </label>

                  <input
                    type="url"
                    placeholder="https://meet.google.com/..."
                    value={meetingLink}
                    onChange={(e) =>
                      setMeetingLink(
                        e.target.value
                      )
                    }
                    style={{
                      width: "100%",
                      padding: "12px",
                      marginTop: "8px",
                      marginBottom: "18px",
                      borderRadius: "8px",
                      border:
                        "1px solid #d1d5db",
                    }}
                  />
                </>
              )}

              {/* LOCATION */}

              {meetingType ===
                "In Person" && (
                <>
                  <label>
                    <strong>
                      Meeting Location
                    </strong>
                  </label>

                  <input
                    type="text"
                    placeholder="Enter meeting location"
                    value={location}
                    onChange={(e) =>
                      setLocation(
                        e.target.value
                      )
                    }
                    style={{
                      width: "100%",
                      padding: "12px",
                      marginTop: "8px",
                      marginBottom: "18px",
                      borderRadius: "8px",
                      border:
                        "1px solid #d1d5db",
                    }}
                  />
                </>
              )}

              {/* NOTES */}

              <label>
                <strong>Admin Notes</strong>
              </label>

              <textarea
                placeholder="Additional notes..."
                value={adminNotes}
                onChange={(e) =>
                  setAdminNotes(
                    e.target.value
                  )
                }
                rows="4"
                style={{
                  width: "100%",
                  padding: "12px",
                  marginTop: "8px",
                  marginBottom: "20px",
                  borderRadius: "8px",
                  border:
                    "1px solid #d1d5db",
                  resize: "vertical",
                }}
              />

              {/* ACTIONS */}

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  justifyContent: "flex-end",
                }}
              >
                <button
                  type="button"
                  onClick={closeSchedule}
                  style={{
                    padding: "12px 18px",
                    border: "1px solid #d1d5db",
                    background: "#ffffff",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    padding: "12px 18px",
                    border: "none",
                    background: "#2563eb",
                    color: "#ffffff",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "700",
                  }}
                >
                  {saving
                    ? "Saving..."
                    : `Schedule — ${formatPrice(
                        selectedPrice
                      )}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default CounselingRequests;