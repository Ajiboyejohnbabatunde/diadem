const express = require("express");
const User = require("../models/User");
const Property = require("../models/Property");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// GET /api/admin/users
router.get("/users", protect, adminOnly, async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Failed to load users", error: err.message });
  }
});

// PATCH /api/admin/users/:id/approve-kyc
router.patch("/users/:id/approve-kyc", protect, adminOnly, async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(
      req.params.id,
      { "kyc.status": "verified" },
      { new: true }
    ).select("-password");
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "KYC approval failed", error: err.message });
  }
});

// DELETE /api/admin/users/:id (Super Admin removes user/vendor & their properties)
router.delete("/users/:id", protect, adminOnly, async (req, res) => {
  try {
    await Property.deleteMany({ vendor: req.params.id });
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Account and associated listings removed" });
  } catch (err) {
    res.status(500).json({ message: "Failed to remove account", error: err.message });
  }
});

module.exports = router;
