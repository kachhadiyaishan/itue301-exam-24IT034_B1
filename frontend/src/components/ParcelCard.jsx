export default function ParcelCard({ parcel, onCancel, onStatus }) {
  return <article className="parcel">
    <div className="parcel-top"><strong>Parcel #{parcel._id.slice(-6).toUpperCase()}</strong><span className={"status " + parcel.status.toLowerCase().replaceAll(" ", "-")}>{parcel.status}</span></div>
    <p><b>Receiver:</b> {parcel.receiverName}</p><p><b>Delivery:</b> {parcel.deliveryAddress}</p>
    <p><b>Pickup:</b> {parcel.pickupHub?.name || "Hub"} – {parcel.pickupHub?.city || ""}</p>
    <p><b>Weight:</b> {parcel.weight} kg &nbsp; <b>Charge:</b> ₹{parcel.charge}</p>
    {onCancel && !["Delivered", "Cancelled"].includes(parcel.status) && <button className="small secondary" onClick={() => onCancel(parcel._id)}>Cancel parcel</button>}
    {onStatus && <div className="inline"><select defaultValue={parcel.status} onChange={e => onStatus(parcel._id, e.target.value)}><option>Booked</option><option>Picked Up</option><option>In Transit</option><option>Delivered</option><option>Cancelled</option></select></div>}
  </article>;
}