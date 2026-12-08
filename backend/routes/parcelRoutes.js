import { Router } from "express";
import mongoose from "mongoose";
import Parcel from "../models/Parcel.js";
import Hub from "../models/Hub.js";
import { authGuard } from "../middleware/authGuard.js";
import { authorize } from "../middleware/authorize.js";
import { validateParcel } from "../middleware/validateParcel.js";
import parcelEvents from "../events/parcelEvents.js";

const router = Router();

router.post("/", authGuard, validateParcel, async (req, res, next) => {
  try {
    const hub = await Hub.findOne({ _id: req.body.pickupHub, active: true });
    if (!hub) return res.status(400).json({ message: "Select a valid active pickup hub" });
    const weight = Number(req.body.weight);
    const service = req.body.service || "standard";
    const charge = Number((50 + weight * 20 + (service === "express" ? 100 : 0)).toFixed(2));
    const parcel = await Parcel.create({
      customer: req.user.id, pickupHub: hub._id, deliveryAddress: req.body.deliveryAddress,
      receiverName: req.body.receiverName, receiverPhone: req.body.receiverPhone,
      weight, service, charge
    });
    parcelEvents.emit("parcelBooked", parcel);
    res.status(201).json({ message: "Parcel booked successfully", parcel });
  } catch (error) { next(error); }
});

router.get("/my", authGuard, async (req, res, next) => {
  try {
    const parcels = req.user.role === "agent"
      ? await Parcel.find().populate("customer", "name email").populate("pickupHub", "name city").sort({ createdAt: -1 })
      : await Parcel.find({ customer: req.user.id }).populate("pickupHub", "name city").sort({ createdAt: -1 });
    res.json({ parcels });
  } catch (error) { next(error); }
});

router.patch("/:id/cancel", authGuard, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid parcel id" });
    const parcel = await Parcel.findOne({ _id: req.params.id, customer: req.user.id });
    if (!parcel) return res.status(404).json({ message: "Parcel not found" });
    if (["Delivered", "Cancelled"].includes(parcel.status)) return res.status(400).json({ message: "This parcel cannot be cancelled" });
    parcel.status = "Cancelled";
    await parcel.save();
    parcelEvents.emit("parcelStatusChanged", parcel);
    res.json({ message: "Parcel cancelled", parcel });
  } catch (error) { next(error); }
});

router.patch("/:id/status", authGuard, authorize("agent"), async (req, res, next) => {
  try {
    const allowed = ["Picked Up", "In Transit", "Delivered", "Cancelled"];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: "Invalid parcel status" });
    const parcel = await Parcel.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
    if (!parcel) return res.status(404).json({ message: "Parcel not found" });
    parcelEvents.emit("parcelStatusChanged", parcel);
    res.json({ message: "Parcel status updated", parcel });
  } catch (error) { next(error); }
});

export default router;