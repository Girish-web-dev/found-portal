import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ rollNumber: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError("");
      await login(form);
      navigate(location.state?.from || "/dashboard");
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-shell">
      <form className="auth-card" onSubmit={handleSubmit}>
        <span className="eyebrow">Welcome back</span>
        <h1>Login with your college roll number</h1>
        <p>Use your verified campus identity to report, track, and claim items securely.</p>

        <label>
          Roll number
          <input
            required
            value={form.rollNumber}
            onChange={(event) => setForm({ ...form, rollNumber: event.target.value })}
            placeholder="2023001233"
          />
        </label>

        <label>
          Password
          <input
            required
            type="password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            placeholder="Minimum 6 characters"
          />
        </label>

        {error && <div className="alert error">{error}</div>}

        <button className="primary-button" disabled={loading} type="submit">
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="muted-text">
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </form>
    </section>
  );
};

export default LoginPage;
