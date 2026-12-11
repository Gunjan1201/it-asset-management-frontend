import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Boxes, Mail, UserRound, LockKeyhole } from "lucide-react";
import { registerUser, getErrorMessage } from "../services/api";
import ErrorMessage from "../components/ErrorMessage";

export default function Register() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(null);
  async function submit(event) {
    event.preventDefault(); setBusy(true); setError("");
    const form = new FormData(event.currentTarget);
    const payload = { full_name: form.get("full_name").trim(), email: form.get("email").trim(), password: form.get("password") };
    try { const result = await registerUser(payload); setCreated(result); }
    catch (err) { setError(getErrorMessage(err, "Could not register this user.")); }
    finally { setBusy(false); }
  }
  return <div className="login-screen"><section className="login-card">
    <div className="login-logo"><Boxes size={27} /></div><p className="eyebrow">IT OPERATIONS</p><h1>Register user</h1>
    <p className="muted">Create an application user using the registration endpoint supported by the API.</p>
    {created ? <><div className="success-message">User {created.email} was registered successfully. Role: {created.role}.</div><button className="button button-primary button-full" onClick={() => navigate("/login")}>Go to login</button></> :
      <form onSubmit={submit} className="form-stack">
        <label>Full name</label><div className="input-with-icon"><UserRound size={17}/><input name="full_name" required minLength="2" maxLength="100" placeholder="Full name"/></div>
        <label>Email address</label><div className="input-with-icon"><Mail size={17}/><input name="email" type="email" required placeholder="you@company.com"/></div>
        <label>Password</label><div className="input-with-icon"><LockKeyhole size={17}/><input name="password" type="password" required minLength="12" maxLength="128" placeholder="At least 12 characters"/></div>
        <ErrorMessage message={error}/><button className="button button-primary button-full" disabled={busy}>{busy ? "Registering..." : "Create user"}</button>
      </form>}
    <p className="login-footnote"><Link className="text-link" to="/login">Back to login</Link></p>
  </section></div>;
}
