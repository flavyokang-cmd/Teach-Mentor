import React, { useEffect, useState } from "react";

function CounselingRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/counseling"
      );

      const data = await response.json();

      console.log("Server response:", data);

      if (!response.ok) {
        throw new Error(
          data.message || "Could not retrieve counseling requests."
        );
      }

      if (!data.success) {
        throw new Error(
          data.message || "Could not retrieve counseling requests."
        );
      }

      setRequests(data.requests || []);
    } catch (err) {
      console.error("Counseling request error:", err);

      setError(
        err.message ||
          "Unable to connect to the TeachMentor server. Make sure the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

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
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            background: "#ffffff",
            padding: "25px",
            borderRadius: "16px",
            boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
            marginBottom: "25px",
          }}
        >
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
            Manage teacher counseling requests.
          </p>

          <button
            onClick={loadRequests}
            style={{
              padding: "11px 20px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Refresh
          </button>
        </div>

        {/* LOADING */}
        {loading && (
          <div
            style={{
              background: "white",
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
              border: "1px solid #fecdd3",
              color: "#be123c",
              padding: "25px",
              borderRadius: "12px",
            }}
          >
            <h3>Unable to load requests</h3>

            <p>{error}</p>

            <p>
              Backend:
              <strong> http://localhost:5000</strong>
            </p>

            <button
              onClick={loadRequests}
              style={{
                padding: "10px 18px",
                background: "#be123c",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Try Again
            </button>
          </div>
        )}

        {/* NO REQUESTS */}
        {!loading && !error && requests.length === 0 && (
          <div
            style={{
              background: "white",
              padding: "50px",
              borderRadius: "16px",
              textAlign: "center",
            }}
          >
            <h2>No Counseling Requests</h2>

            <p style={{ color: "#667085" }}>
              There are currently no counseling requests.
            </p>
          </div>
        )}

        {/* REQUESTS */}
        {!loading && !error && requests.length > 0 && (
          <div
            style={{
              display: "grid",
              gap: "20px",
            }}
          >
            {requests.map((request) => (
              <div
                key={request.id}
                style={{
                  background: "white",
                  padding: "25px",
                  borderRadius: "16px",
                  boxShadow:
                    "0 4px 15px rgba(0,0,0,0.06)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "15px",
                  }}
                >
                  <h2
                    style={{
                      margin: 0,
                      color: "#172033",
                    }}
                  >
                    {request.fullname}
                  </h2>

                  <span
                    style={{
                      padding: "7px 14px",
                      borderRadius: "20px",
                      background:
                        request.status === "Accepted"
                          ? "#dcfce7"
                          : request.status === "Rejected"
                          ? "#fee2e2"
                          : "#fef3c7",
                      color:
                        request.status === "Accepted"
                          ? "#166534"
                          : request.status === "Rejected"
                          ? "#991b1b"
                          : "#92400e",
                      fontWeight: "600",
                    }}
                  >
                    {request.status || "Pending"}
                  </span>
                </div>

                <p>
                  <strong>Email:</strong>{" "}
                  {request.email}
                </p>

                <p>
                  <strong>Topic:</strong>{" "}
                  {request.topic}
                </p>

                <p>
                  <strong>Preferred Date:</strong>{" "}
                  {request.preferred_date}
                </p>

                <p>
                  <strong>Preferred Time:</strong>{" "}
                  {request.preferred_time}
                </p>

                <p>
                  <strong>Message:</strong>{" "}
                  {request.message}
                </p>

                <p>
                  <strong>Counseling Fee:</strong>{" "}
                  {request.counseling_fee || "Not set"}
                </p>

                <p>
                  <strong>Meeting Type:</strong>{" "}
                  {request.meeting_type || "Not set"}
                </p>

                {request.meeting_link && (
                  <p>
                    <strong>Meeting Link:</strong>{" "}
                    {request.meeting_link}
                  </p>
                )}

                {request.location && (
                  <p>
                    <strong>Location:</strong>{" "}
                    {request.location}
                  </p>
                )}

                {request.admin_notes && (
                  <p>
                    <strong>Admin Notes:</strong>{" "}
                    {request.admin_notes}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CounselingRequests;