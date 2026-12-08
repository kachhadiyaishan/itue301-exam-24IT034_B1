import mongoose from "mongoose";

const parcelSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
  pickupHub: { type: mongoose.Schema.Types.ObjectId, ref: "Hub", required: true },
  deliveryAddress: { type: String, required: true, trim: true },
  receiverName: { type: String, required: true, trim: true },
  receiverPhone: { type: String, required: true, trim: true },
  weight: { type: Number, required: true, min: 0.1, max: 100 },
  service: { type: String, enum: ["standard", "express"], default: "standard" },
  charge: { type: Number, required: true, min: 1 },
  status: { type: String, enum: ["Booked", "Picked Up", "In Transit", "Delivered", "Cancelled"], default: "Booked" }
}, { timestamps: true });

export default mongoose.model("Parcel", parcelSchema);