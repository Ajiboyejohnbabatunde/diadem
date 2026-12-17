const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String, required: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "vendor", "admin"], default: "user" },
    kyc: {
      status: {
        type: String,
        enum: ["unverified", "pending", "verified", "rejected"],
        default: "unverified",
      },
      photoUrl: { type: String, default: "" },
      dateOfBirth: { type: String, default: "" },
      age: { type: Number },
      stateOfOrigin: { type: String, default: "" },
      idType: { type: String, default: "" },
      idNumber: { type: String, default: "" },
      idDocumentUrl: { type: String, default: "" },
      correlationChecked: { type: Boolean, default: false },
      correlationNotes: { type: String, default: "" },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
