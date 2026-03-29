const express = require("express");
const router = express.Router();
const {
  applyForJob,
  getMyApplications,
  getJobApplicants,
  updateApplicationStatus,
  withdrawApplication,
} = require("../controllers/applicationController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Job seeker routes
router.post("/:jobId", protect, authorizeRoles("jobseeker"), applyForJob);
router.get("/my", protect, authorizeRoles("jobseeker"), getMyApplications);
router.delete("/:id", protect, authorizeRoles("jobseeker"), withdrawApplication);

// Recruiter routes
router.get("/job/:jobId", protect, authorizeRoles("recruiter"), getJobApplicants);
router.put("/:id/status", protect, authorizeRoles("recruiter"), updateApplicationStatus);

module.exports = router;