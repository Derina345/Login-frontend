function Fail() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#e6ecf0",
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
        <h1 style={{ color: "#e0245e", marginBottom: "20px" }}>Login Failed</h1>
        <p style={{ color: "#657786", marginBottom: "24px" }}>
          The username or password you entered is incorrect.
        </p>
        <button
          onClick={() => window.history.back()}
          style={{
            padding: "12px 24px",
            borderRadius: "9999px",
            backgroundColor: "#1DA1F2",
            color: "white",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "14px",
          }}
        >
          Try Again
        </button>
      </div>
    </div>
  );
}

export default Fail;