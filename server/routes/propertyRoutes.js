const express = require("express");
const Property = require("../models/Property");
const { protect } = require("../middleware/auth");
const { cloudUpload } = require("../config/cloudinary");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { state, category, type, maxPrice } = req.query;
    const query = {};
    if (state) query.state = state;
    if (category) query.category = category;
    if (type) query.listingType = type;
    if (maxPrice) query.price = { $lte: Number(maxPrice) };

    const properties = await Property.find(query)
      .populate("vendor", "fullName kyc.status")
      .sort({ createdAt: -1 });

    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch properties", error: err.message });
  }
});

router.post("/", protect, cloudUpload.single("image"), async (req, res) => {
  try {
    const { title, category, listingType, state, location, price, beds, baths, sqm, titleDoc } = req.body;

    const property = await Property.create({
      vendor: req.user.id,
      title,
      category,
      listingType,
      state,
      location,
      price: Number(price),
      beds: Number(beds) || 0,
      baths: Number(baths) || 0,
      sqm: Number(sqm),
      titleDoc,
      image: req.file ? req.file.path : "/images/house1.jpg",
    });

    res.status(201).json(property);
  } catch (err) {
    res.status(500).json({ message: "Failed to publish property", error: err.message });
  }
});

module.exports = router;
 