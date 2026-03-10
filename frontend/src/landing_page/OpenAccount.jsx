import React from "react";

function OpenAccount() {
  return (
    <>
      <div
        className="container mt-5"
        style={{ textAlign: "center", padding: "50px 0" }}
      >
        <h1 className="mb-3">Open a Zerodha account</h1>
        <p className="mb-5">
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
          F&O trades.
        </p>
        <button
          className="mb-5"
          style={{
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            padding: "10px 20px",
            borderRadius: "5px",
            width: "20%",
            margin: "0 auto",
          }}
        >
          Sign Up
        </button>
      </div>
    </>
  );
}
export default OpenAccount;
