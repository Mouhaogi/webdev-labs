import { useState } from "react";
import { api, login } from "../api.js";

export default function AuthForm({ onLogin }) {
  const [registering, setRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const body = { email, password };
      if (registering) await api("/api/auth/register", { method: "POST", body });
      const user = await login(body);
      onLogin(user);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return <form onSubmit={submit}>
    <h2>{registering ? "Create an account" : "Log in to add events"}</h2>
    <label htmlFor="email">Email</label>
    <input type="email" id="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
    <label htmlFor="password">Password</label>
    <input type="password" id="password" autoComplete={registering ? "new-password" : "current-password"}
      value={password} onChange={(e) => setPassword(e.target.value)} />
    {error && <p className="error" role="alert">{error}</p>}
    <div className="actions">
      <button type="submit" disabled={busy}>{registering ? "Register" : "Log in"}</button>
      <button type="button" disabled={busy} onClick={() => { setRegistering(!registering); setError(""); setPassword(""); }}>
        {registering ? "Already registered? Log in" : "No account? Register"}
      </button>
    </div>
  </form>;
}
