const express = require("express");
const router = express.Router();
const {
  createJob, getJobs, getJobById,
  updateJob, deleteJob, getMyJobs,
} = require("../controllers/jobController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Public routes
router.get("/", getJobs);
router.get("/:id", getJobById);

// Recruiter only
router.post("/", protect, authorizeRoles("recruiter"), createJob);
router.get("/recruiter/myjobs", protect, authorizeRoles("recruiter"), getMyJobs);
router.put("/:id", protect, authorizeRoles("recruiter"), updateJob);
router.delete("/:id", protect, authorizeRoles("recruiter"), deleteJob);

module.exports = router;