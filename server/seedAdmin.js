require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

async function resetAdmin() {
  await mongoose.connect(process.env.MONGO_URI);
  const hash = await bcrypt.hash("Admin@Diadem2026", 10);
  await User.findOneAndUpdate(
    { email: "admin@diadem.com.ng" },
    {
      fullName: "Diadem Super Admin",
      phone: "+234 800 342 3360",
      password: hash,
      role: "admin",
      "kyc.status": "verified",
    },
    { upsert: true, new: true }
  );
  console.log("Admin password reset to Admin@Diadem2026!");
  process.exit(0);
}

resetAdmin();
