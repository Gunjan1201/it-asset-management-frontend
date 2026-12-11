import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Boxes, LockKeyhole, Mail } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import ErrorMessage from "../components/ErrorMessage";

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (isAuthenticated) return <Navigate to="/" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(email, password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.response?.data?.detail || "Login failed. Check your email and password.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login-screen">
      <section className="login-card">
        <div className="login-logo"><Boxes size={27} /></div>
        <p className="eyebrow">IT OPERATIONS</p>
        <h1>Welcome back</h1>
        <p className="muted">Sign in to manage your organization's IT assets.</p>
        <form onSubmit={handleSubmit} className="form-stack">
          <label>Email address</label>
          <div className="input-with-icon"><Mail size={17} /><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" required /></div>
          <label>Password</label>
          <div className="input-with-icon"><LockKeyhole size={17} /><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" required /></div>
          <ErrorMessage message={error} />
          <button className="button button-primary button-full" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</button>
        </form>
        <p className="login-footnote">Practice frontend connected to your FastAPI backend<br/><Link className="text-link" to="/register">Register a user account</Link></p>
      </section>
    </div>
  );
}
