const express = require("express");
const router = express.Router();
const {
  getProfile, updateProfile, uploadResume, getPublicProfile,
} = require("../controllers/profileController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const { upload } = require("../config/cloudinary");

router.get("/", protect, getProfile);
router.put("/", protect, updateProfile);
router.post(
  "/resume",
  protect,
  authorizeRoles("jobseeker"),
  upload.single("resume"),
  uploadResume
);
router.get("/:id", protect, getPublicProfile);

module.exports = router;