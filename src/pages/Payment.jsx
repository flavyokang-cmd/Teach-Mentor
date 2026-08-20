import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CreditCard,
  CheckCircle,
  ShieldCheck,
  Smartphone,
  Wallet,
} from "lucide-react";

import "./Payment.css";

function Payment() {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedService = location.state?.service || "Registration";
  const selectedPrice = location.state?.price || "2,000 XAF";

  const [paymentMethod, setPaymentMethod] =
    useState("Mobile Money");

  const [reference, setReference] = useState("");

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");

  const [error, setError] = useState("");

  const amountNumber = Number(
    selectedPrice.replace(/[^0-9]/g, "")
  );

  const handlePayment = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!reference.trim()) {
      setError("Please enter your payment reference.");
      return;
    }

    try {
      setLoading(true);

      /*
        Your backend currently requires
        a counselingId for the payment API.

        This payment page is therefore ready
        for the payment system, but service
        payments such as Registration,
        Mentorship and Certificate will need
        their own database records/API route.
      */

      const response = await fetch(
        "http://localhost:5000/api/payments",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            counselingId: 1,
            paymentReference: reference.trim(),
            paymentMethod,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(
          data.message ||
            "Payment could not be submitted."
        );
      }

      setMessage(
        "Payment submitted successfully. Your payment is awaiting confirmation."
      );

      setReference("");

    } catch (err) {
      console.error(err);

      setError(
        err.message ||
          "Unable to connect to the TeachMentor payment server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payment-page">

      {/* HEADER */}

      <header className="payment-header">

        <button
          className="payment-back"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="payment-brand">
          <div className="payment-brand-icon">
            <Wallet size={22} />
          </div>

          <div>
            <strong>TeachMentor</strong>
            <span>Secure Payments</span>
          </div>
        </div>

      </header>


      {/* CONTENT */}

      <main className="payment-container">

        <div className="payment-title">

          <span>SECURE PAYMENT</span>

          <h1>
            Complete Your Payment
          </h1>

          <p>
            Pay securely for your selected TeachMentor service.
          </p>

        </div>


        <div className="payment-layout">

          {/* LEFT */}

          <section className="payment-form-card">

            <div className="payment-card-heading">

              <div className="payment-heading-icon">
                <CreditCard size={22} />
              </div>

              <div>
                <h2>
                  Payment Details
                </h2>

                <p>
                  Enter your payment information below.
                </p>
              </div>

            </div>


            {/* SERVICE */}

            <div className="selected-service">

              <div>
                <span>
                  SELECTED SERVICE
                </span>

                <strong>
                  {selectedService}
                </strong>
              </div>

              <strong className="selected-price">
                {selectedPrice}
              </strong>

            </div>


            {/* PAYMENT METHOD */}

            <div className="form-group">

              <label>
                Payment Method
              </label>

              <div className="payment-methods">

                <button
                  type="button"
                  className={
                    paymentMethod === "Mobile Money"
                      ? "payment-method active"
                      : "payment-method"
                  }
                  onClick={() =>
                    setPaymentMethod("Mobile Money")
                  }
                >
                  <Smartphone size={20} />

                  <div>
                    <strong>
                      Mobile Money
                    </strong>

                    <span>
                      MTN / Orange Money
                    </span>
                  </div>
                </button>


                <button
                  type="button"
                  className={
                    paymentMethod === "Bank Transfer"
                      ? "payment-method active"
                      : "payment-method"
                  }
                  onClick={() =>
                    setPaymentMethod("Bank Transfer")
                  }
                >
                  <CreditCard size={20} />

                  <div>
                    <strong>
                      Bank Transfer
                    </strong>

                    <span>
                      Direct bank payment
                    </span>
                  </div>
                </button>

              </div>

            </div>


            {/* REFERENCE */}

            <form onSubmit={handlePayment}>

              <div className="form-group">

                <label>
                  Payment Reference
                </label>

                <input
                  type="text"
                  value={reference}
                  onChange={(e) =>
                    setReference(e.target.value)
                  }
                  placeholder="Enter your transaction/reference number"
                />

                <small>
                  Enter the reference number received
                  after completing your payment.
                </small>

              </div>


              {error && (
                <div className="payment-error">
                  {error}
                </div>
              )}


              {message && (
                <div className="payment-success">

                  <CheckCircle size={20} />

                  <span>
                    {message}
                  </span>

                </div>
              )}


              <button
                type="submit"
                className="submit-payment"
                disabled={loading}
              >

                {loading ? (
                  "Submitting..."
                ) : (
                  <>
                    <CreditCard size={18} />
                    Submit Payment
                  </>
                )}

              </button>

            </form>


            <div className="payment-security">

              <ShieldCheck size={18} />

              <span>
                Your payment information is handled
                securely by TeachMentor.
              </span>

            </div>

          </section>


          {/* RIGHT */}

          <aside className="payment-summary">

            <div className="summary-icon">
              <Wallet size={25} />
            </div>

            <span>
              PAYMENT SUMMARY
            </span>

            <h2>
              {selectedService}
            </h2>

            <div className="summary-line">
              <span>
                Service
              </span>

              <strong>
                {selectedService}
              </strong>
            </div>

            <div className="summary-line">
              <span>
                Payment method
              </span>

              <strong>
                {paymentMethod}
              </strong>
            </div>

            <div className="summary-total">

              <span>
                Total
              </span>

              <strong>
                {amountNumber.toLocaleString()} XAF
              </strong>

            </div>

            <div className="summary-note">

              <CheckCircle size={17} />

              <span>
                Payment confirmation will be
                reviewed by the TeachMentor
                administration team.
              </span>

            </div>

          </aside>

        </div>

      </main>

    </div>
  );
}

export default Payment;