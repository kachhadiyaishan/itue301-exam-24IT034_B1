import { useEffect, useState } from "react";
import { api } from "../api.js";
import ParcelCard from "../components/ParcelCard.jsx";
export default function AgentPanel() {
  const [parcels, setParcels] = useState([]); const [error, setError] = useState("");
  async function load() { try { const data = await api("/parcels/my"); setParcels(data.parcels); } catch (err) { setError(err.message); } }
  useEffect(() => { load(); }, []);
  async function update(id, status) { try { await api("/parcels/" + id + "/status", { method: "PATCH", body: JSON.stringify({ status }) }); load(); } catch (err) { setError(err.message); } }
  return <section className="content"><p className="eyebrow">OPERATIONS</p><h1>Agent panel</h1><p className="muted">Update the delivery status of customer parcels.</p>{error && <p className="error">{error}</p>}
    <div className="parcel-grid">{parcels.map(p => <ParcelCard key={p._id} parcel={p} onStatus={update} />)}</div>
  </section>;
}