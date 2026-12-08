export function validateParcel(req, res, next) {
  const { pickupHub, deliveryAddress, receiverName, receiverPhone, weight, service } = req.body;
  if (!pickupHub || !deliveryAddress || !receiverName || !receiverPhone || !weight) {
    return res.status(400).json({ message: "Please fill all required parcel fields" });
  }
  if (!Number.isFinite(Number(weight)) || Number(weight) < 0.1 || Number(weight) > 100) {
    return res.status(400).json({ message: "Weight must be between 0.1 and 100 kg" });
  }
  if (service && !["standard", "express"].includes(service)) {
    return res.status(400).json({ message: "Choose standard or express service" });
  }
  next();
}