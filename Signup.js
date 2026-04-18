import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    // 🔹 Validation
    if (!name || !email || !password) {
      return alert("All fields are required ❌");
    }

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/api/auth/signup", { // ✅ FIXED URL
        name,
        email,
        password,
      });

      alert("Signup Successful ✅");
      navigate("/login");

    } catch (err) {
      console.log(err.response?.data);
      alert(err.response?.data?.msg || "Signup Failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <h2>Create Account ✨</h2>

      <form onSubmit={handleSignup}>
        <input
          type="text"
          placeholder="👤 Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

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

        <button className="primary-btn" disabled={loading}>
          {loading ? "Signing up..." : "Signup"}
        </button>
      </form>

      <p>
        Already have an account?{" "}
        <Link to="/login" className="link">
          Login
        </Link>
      </p>
    </div>
  );
}

export default Signup;