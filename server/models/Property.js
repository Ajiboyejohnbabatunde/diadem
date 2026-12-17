const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    category: { type: String, enum: ["House", "Land"], required: true },
    listingType: { type: String, enum: ["Sale", "Rent"], required: true },
    state: { type: String, required: true },
    location: { type: String, required: true },
    price: { type: Number, required: true },
    beds: { type: Number, default: 0 },
    baths: { type: Number, default: 0 },
    sqm: { type: Number, required: true },
    titleDoc: { type: String, required: true },
    image: { type: String, default: "/images/house1.jpg" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Property", propertySchema);
