const express = require("express");
const User = require("../models/User");
const { protect } = require("../middleware/auth");
const { cloudUpload } = require("../config/cloudinary");

const router = express.Router();

function calculateAge(dobString) {
  const dob = new Date(dobString);
  if (Number.isNaN(dob.getTime())) return 0;
  const diff = Date.now() - dob.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
}

// POST /api/kyc/submit
router.post(
  "/submit",
  protect,
  cloudUpload.fields([
    { name: "photo", maxCount: 1 },
    { name: "idDocument", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const { dateOfBirth, stateOfOrigin, idType, idNumber, attestedMatch } = req.body;
      const computedAge = calculateAge(dateOfBirth);

      if (computedAge < 18) {
        return res.status(400).json({ message: "Vendor must be at least 18 years old based on Date of Birth" });
      }

      if (idType === "NIN Slip / Card" && !/^\d{11}$/.test(String(idNumber).trim())) {
        return res.status(400).json({ message: "Nigerian NIN must be exactly 11 digits" });
      }

      if (attestedMatch !== "true") {
        return res.status(400).json({ message: "You must confirm that your Name, Date of Birth, and Live Photo match your Nigerian ID" });
      }

      const photoFile = req.files?.photo?.[0];
      const idFile = req.files?.idDocument?.[0];

      if (!photoFile || !idFile) {
        return res.status(400).json({ message: "Both a Live Camera Selfie and a clear NIN/ID photo are required" });
      }

      const user = await User.findById(req.user.id);
      const updatedUser = await User.findByIdAndUpdate(
        req.user.id,
        {
          kyc: {
            status: "pending",
            photoUrl: photoFile.path,
            dateOfBirth,
            age: computedAge,
            stateOfOrigin,
            idType,
            idNumber: String(idNumber).trim(),
            idDocumentUrl: idFile.path,
            correlationChecked: true,
            correlationNotes: `Name (${user.fullName}), DOB (${dateOfBirth}), Live Selfie & ${idType} submitted for Admin correlation review`,
          },
        },
        { new: true }
      ).select("-password");

      res.json({ message: "Nigerian KYC submitted for Name, DOB & Face correlation check", user: updatedUser });
    } catch (err) {
      res.status(500).json({ message: "KYC submission failed", error: err.message });
    }
  }
);

module.exports = router;
