import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      return alert("All fields are required ❌");
    }

    try {
      setLoading(true);

      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      console.log("SUCCESS RESPONSE:", res.data);

      // ✅ FIX: store BOTH userName + userId
      localStorage.setItem("userName", res.data.name);
      localStorage.setItem("userId", res.data.userId);   // 🔥 IMPORTANT

      // ✅ update state
      setUser(res.data.name);

      alert(res.data.msg);

      navigate("/dashboard");

    } catch (err) {
      console.log("ERROR RESPONSE:", err.response?.data);
      alert(err.response?.data?.msg || "Login Failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <h2>Welcome Back 👋</h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="📧 Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="🔒 Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="primary-btn" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p>
        Don't have an account?{" "}
        <Link to="/signup" className="link">
          Signup
        </Link>
      </p>
    </div>
  );
}

export default Login;