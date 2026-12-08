import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext.jsx";
export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" }); const [error, setError] = useState("");
  const { register } = useAuth(); const navigate = useNavigate();
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function submit(e) { e.preventDefault(); setError(""); try { await register(form.name, form.email, form.password); navigate("/book"); } catch (err) { setError(err.message); } }
  return <section className="auth-card"><p className="eyebrow">GET STARTED</p><h1>Create your account</h1><form onSubmit={submit}>
    <label>Full name<input name="name" value={form.name} onChange={change} required /></label>
    <label>Email<input name="email" type="email" value={form.email} onChange={change} required /></label>
    <label>Password<input name="password" type="password" minLength="6" value={form.password} onChange={change} required /></label>
    {error && <p className="error">{error}</p>}<button>Create account</button>
  </form><p className="muted">Already registered? <Link to="/login">Login</Link></p></section>;
}