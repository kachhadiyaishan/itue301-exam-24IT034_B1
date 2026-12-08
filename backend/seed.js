import dotenv from "dotenv";
import mongoose from "mongoose";
import Hub from "./models/Hub.js";
dotenv.config();
try {
  await mongoose.connect(process.env.MONGO_URI);
  const count = await Hub.countDocuments();
  if (!count) {
    await Hub.create([
      { name: "Central Hub", city: "Vadodara", address: "Central sorting office", active: true },
      { name: "West Hub", city: "Ahmedabad", address: "West zone sorting office", active: true },
      { name: "City Hub", city: "Surat", address: "City parcel centre", active: true }
    ]);
    console.log("Sample hubs created");
  } else {
    console.log("Hubs already exist; no seed data added");
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}