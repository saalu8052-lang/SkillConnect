import { useState } from "react";
import "./Register.css";

function Register({ initialMode = "register", onClose }) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("freelancer");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (mode === "register" && password !== confirmPassword) {
      alert("Password and Confirm Password do not match!");
      return;
    }

    setLoading(true);

    try {
      const url =
        mode === "register"
          ? "http://localhost:5000/api/auth/register"
          : "http://localhost:5000/api/auth/login";

      const body =
        mode === "register"
          ? { name, email, password, role }
          : { email, password };

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Request failed");
      }

      if (mode === "register") {
        alert("Account created successfully! Please Login.");

        setMode("login");
        setName("");
        setEmail("");
        setPhone("");
        setPassword("");
        setConfirmPassword("");
      } else {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        alert("Login Successful! Welcome to SkillConnect.");

        onClose();
      }
    } catch (error) {
      alert(error.message || "Server connection failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-overlay" onClick={onClose}>
      <div className="auth-box" onClick={(e) => e.stopPropagation()}>

        <button
          type="button"
          className="auth-close"
          onClick={onClose}
        >
          ×
        </button>

        <div className="auth-heading">
          <h2>
            {mode === "register"
              ? "Create Your Account"
              : "Welcome Back!"}
          </h2>

          <p>
            {mode === "register"
              ? "Join SkillConnect and start your journey"
              : "Login to continue to SkillConnect"}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>

          {mode === "register" && (
            <>
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />

              <label>Select Your Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option value="freelancer">Freelancer</option>
                <option value="client">Client</option>
              </select>
            </>
          )}

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />

          {mode === "register" && (
            <>
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                minLength={6}
                required
              />
            </>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading
              ? "Please Wait..."
              : mode === "register"
              ? "Create Account"
              : "Login"}
          </button>

        </form>

        <div className="auth-switch">
          {mode === "register"
            ? "Already have an account?"
            : "Don't have an account?"}

          <span
            onClick={() => {
              setMode(mode === "register" ? "login" : "register");
              setPassword("");
              setConfirmPassword("");
            }}
          >
            {mode === "register" ? " Login" : " Register"}
          </span>
        </div>

      </div>
    </div>
  );
}

export default Register;