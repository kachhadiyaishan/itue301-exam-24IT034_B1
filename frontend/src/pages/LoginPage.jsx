import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";
export default function LoginPage() {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [error, setError] = useState("");
  const { login } = useAuth(); const navigate = useNavigate();
  async function submit(e) { e.preventDefault(); setError(""); try { await login(email, password); navigate("/parcels"); } catch (err) { setError(err.message); } }
  return <section className="auth-card"><p className="eyebrow">WELCOME BACK</p><h1>Login to SwiftParcel</h1><form onSubmit={submit}>
    <label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
    <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} required /></label>
    {error && <p className="error">{error}</p>}<button>Login</button>
  </form><p className="muted">New here? <Link to="/register">Create an account</Link></p></section>;
}