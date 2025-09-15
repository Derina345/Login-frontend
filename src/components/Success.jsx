function Success() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#e6f7e6",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          width: "300px",
          textAlign: "center",
        }}
      >
        <h1 style={{ color: "#28a745", marginBottom: "20px" }}>
          Login Successful
        </h1>
        <p style={{ color: "#657786", marginBottom: "24px" }}>
          Welcome back! You have successfully logged in.
        </p>
        <button
          onClick={() => window.location.href = "/dashboard"}
          style={{
            padding: "12px 24px",
            borderRadius: "9999px",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "14px",
          }}
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}

export default Success;