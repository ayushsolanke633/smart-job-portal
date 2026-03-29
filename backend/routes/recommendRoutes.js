const express = require("express");
const router = express.Router();
const { getRecommendedJobs } = require("../controllers/recommendController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

router.get("/", protect, authorizeRoles("jobseeker"), getRecommendedJobs);

module.exports = router;
