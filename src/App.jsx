import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function App() {
  const [user, setuser] = useState("");
  const [pass, setpass] = useState("");
  const navigate = useNavigate();

  function handleuser(evt) {
    setuser(evt.target.value);
  }

  function handlepass(evt) {
    setpass(evt.target.value);
  }

  function check() {
    var logindetails = axios.post("http://localhost:5000/login", {
      username: user,
      password: pass
    });
    logindetails.then(function (data) {
      if (data.data === true) {
        navigate("/success");
      } else {
        navigate("/fail");
      }
    });
  }

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#e6ecf0",
        fontFamily: "Arial, sans-serif"
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          width: "320px",
          textAlign: "center"
        }}
      >
        <h1 style={{ color: "#262526", marginBottom: "24px" ,}}>Instagram</h1>
        <input
          onChange={handleuser}
          name="username"
          placeholder="Username,email or phone number"
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "16px",
            borderRadius: "9999px",
            border: "1px solid #ccd6dd",
            outline: "none",
            fontSize: "14px"
          }}
        />
        <input
          type="password"
          onChange={handlepass}
          name="password"
          placeholder="Password(eg.123)"
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "24px",
            borderRadius: "9999px",
            border: "1px solid #ccd6dd",
            outline: "none",
            fontSize: "14px"
          }}
        />
        <button
          onClick={check}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "9999px",
            backgroundColor: "#1DA1F2",
            color: "white",
            fontWeight: "bold",
            border: "none",
            cursor: "pointer",
            fontSize: "14px"
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default App;