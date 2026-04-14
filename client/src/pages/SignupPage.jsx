import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";

const SignupPage = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    rollNumber: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setLoading(true);
      setError("");
      await signup(form);
      navigate("/dashboard");
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-shell">
      <form className="auth-card" onSubmit={handleSubmit}>
        <span className="eyebrow">Create account</span>
        <h1>Join the campus recovery network</h1>
        <p>Roll numbers are validated to keep the portal limited to legitimate students and admins.</p>

        <label>
          Full name
          <input
            required
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            placeholder="Your full name"
          />
        </label>

        <label>
          Roll number
          <input
            required
            value={form.rollNumber}
            onChange={(event) => setForm({ ...form, rollNumber: event.target.value })}
            placeholder="2024001111"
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

        <label>
          Confirm password
          <input
            required
            type="password"
            value={form.confirmPassword}
            onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })}
            placeholder="Retype password"
          />
        </label>

        {error && <div className="alert error">{error}</div>}

        <button className="primary-button" disabled={loading} type="submit">
          {loading ? "Creating account..." : "Sign up"}
        </button>

        <p className="muted-text">
          Already registered? <Link to="/login">Go to login</Link>
        </p>
      </form>
    </section>
  );
};

export default SignupPage;
