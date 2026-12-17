const mongoose = require("mongoose");

const escrowSchema = new mongoose.Schema(
  {
    buyer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    buyerName: { type: String, required: true },
    propertyId: { type: String, required: true },
    propertyTitle: { type: String, required: true },
    amountNaira: { type: Number, required: true },
    reference: { type: String, required: true, unique: true },
    paymentMethod: { type: String, required: true },
    gatewayStatus: { type: String, default: "verified" },
    escrowStatus: {
      type: String,
      enum: ["HELD_IN_DIADEM_ESCROW", "INSPECTION_VERIFIED", "RELEASED_TO_VENDOR"],
      default: "HELD_IN_DIADEM_ESCROW",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Escrow", escrowSchema);
