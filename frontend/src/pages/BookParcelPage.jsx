import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api.js";
export default function BookParcelPage() {
  const [hubs, setHubs] = useState([]); const [form, setForm] = useState({ pickupHub: "", deliveryAddress: "", receiverName: "", receiverPhone: "", weight: "1", service: "standard" });
  const [message, setMessage] = useState(""); const [error, setError] = useState(""); const navigate = useNavigate();
  useEffect(() => { api("/hubs").then(data => { setHubs(data.hubs); if (data.hubs[0]) setForm(old => ({ ...old, pickupHub: data.hubs[0]._id })); }).catch(err => setError(err.message)); }, []);
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  const charge = 50 + Number(form.weight || 0) * 20 + (form.service === "express" ? 100 : 0);
  async function submit(e) { e.preventDefault(); setError(""); setMessage(""); try { await api("/parcels", { method: "POST", body: JSON.stringify(form) }); setMessage("Parcel booked successfully!"); setTimeout(() => navigate("/parcels"), 700); } catch (err) { setError(err.message); } }
  return <section className="content narrow"><p className="eyebrow">SHIP WITH EASE</p><h1>Book a parcel</h1><form className="panel form-grid" onSubmit={submit}>
    <label>Pickup hub<select name="pickupHub" value={form.pickupHub} onChange={change} required><option value="">Select hub</option>{hubs.map(h => <option key={h._id} value={h._id}>{h.name} – {h.city}</option>)}</select></label>
    <label>Receiver name<input name="receiverName" value={form.receiverName} onChange={change} required /></label>
    <label>Receiver phone<input name="receiverPhone" value={form.receiverPhone} onChange={change} required /></label>
    <label>Delivery address<input name="deliveryAddress" value={form.deliveryAddress} onChange={change} required /></label>
    <label>Weight (kg)<input name="weight" type="number" min="0.1" max="100" step="0.1" value={form.weight} onChange={change} required /></label>
    <label>Service<select name="service" value={form.service} onChange={change}><option value="standard">Standard</option><option value="express">Express</option></select></label>
    <div className="price-box"><span>Estimated charge</span><strong>₹{Number.isFinite(charge) ? charge.toFixed(2) : "0.00"}</strong><small>Final charge is calculated by the server</small></div>
    {error && <p className="error">{error}</p>}{message && <p className="success">{message}</p>}<button disabled={!hubs.length}>Confirm booking</button>
    {!hubs.length && <p className="muted">No hubs yet. Follow the README to add a hub in MongoDB.</p>}
  </form></section>;
}