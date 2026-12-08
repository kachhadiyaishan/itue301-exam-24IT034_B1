import parcelEvents from "../events/parcelEvents.js";

parcelEvents.on("parcelBooked", (parcel) => {
  setTimeout(() => {
    console.log("[Notification] Booking confirmation prepared for parcel " + parcel._id);
  }, 2000);
});

parcelEvents.on("parcelStatusChanged", (parcel) => {
  setTimeout(() => {
    console.log("[Notification] Parcel " + parcel._id + " status is now " + parcel.status);
  }, 2000);
});