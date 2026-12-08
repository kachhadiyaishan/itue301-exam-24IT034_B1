import { useEffect, useState } from "react";
import { api } from "../api.js";
import ParcelCard from "../components/ParcelCard.jsx";
export default function MyParcelsPage() {
  const [parcels, setParcels] = useState([]); const [error, setError] = useState("");
  async function load() { try { const data = await api("/parcels/my"); setParcels(data.parcels); } catch (err) { setError(err.message); } }
  useEffect(() => { load(); }, []);
  async function cancel(id) { try { await api("/parcels/" + id + "/cancel", { method: "PATCH" }); load(); } catch (err) { setError(err.message); } }
  return <section className="content"><p className="eyebrow">YOUR SHIPMENTS</p><h1>My parcels</h1>{error && <p className="error">{error}</p>}
    {parcels.length ? <div className="parcel-grid">{parcels.map(p => <ParcelCard key={p._id} parcel={p} onCancel={cancel} />)}</div> : <div className="empty panel">No parcels yet. Book your first shipment to see it here.</div>}
  </section>;
}