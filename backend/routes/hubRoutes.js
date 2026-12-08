import { Router } from "express";
import NodeCache from "node-cache";
import Hub from "../models/Hub.js";
import { authGuard } from "../middleware/authGuard.js";
import { authorize } from "../middleware/authorize.js";

const router = Router();
const hubCache = new NodeCache({ stdTTL: 60 });

router.get("/", authGuard, async (req, res, next) => {
  try {
    const cached = hubCache.get("active-hubs");
    if (cached) return res.json({ source: "HIT", hubs: cached });
    const hubs = await Hub.find({ active: true }).sort({ city: 1 });
    hubCache.set("active-hubs", hubs);
    res.json({ source: "MISS", hubs });
  } catch (error) { next(error); }
});

router.patch("/:id", authGuard, authorize("agent"), async (req, res, next) => {
  try {
    const hub = await Hub.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!hub) return res.status(404).json({ message: "Hub not found" });
    hubCache.del("active-hubs");
    res.json({ message: "Hub updated", hub });
  } catch (error) { next(error); }
});

export default router;