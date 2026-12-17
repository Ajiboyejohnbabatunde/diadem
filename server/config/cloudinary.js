const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "diadem_nigeria",
    allowed_formats: ["jpg", "jpeg", "png", "webp", "pdf"],
  },
});

const cloudUpload = multer({ storage });

module.exports = { cloudinary, cloudUpload };
