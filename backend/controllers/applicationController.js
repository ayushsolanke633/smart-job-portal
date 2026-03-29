const Application = require("../models/Application");
const Job = require("../models/Job");
const User = require("../models/User");
const sendEmail = require("../utils/sendEmail");
const { applicationConfirmEmail, statusUpdateEmail } = require("../utils/emailTemplates");

const applyForJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { coverLetter } = req.body;
    const job = await Job.findById(jobId).populate("postedBy", "name email");
    if (!job) return res.status(404).json({ message: "Job not found" });
    const alreadyApplied = await Application.findOne({ applicant: req.user._id, job: jobId });
    if (alreadyApplied) return res.status(400).json({ message: "Already applied for this job" });

    const application = await Application.create({
      applicant: req.user._id, job: jobId,
      resumeUrl: req.user.resume?.url || "", coverLetter,
    });

    // Send confirmation email to job seeker
    sendEmail(
      req.user.email,
      `Application Submitted — ${job.title}`,
      applicationConfirmEmail(req.user.name, job.title, job.company)
    );

    res.status(201).json({ success: true, application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate("job", "title company location jobType")
      .sort({ createdAt: -1 });
    res.json({ success: true, applications });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getJobApplicants = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }
    const applications = await Application.find({ job: req.params.jobId })
      .populate("applicant", "name email skills resume location experience")
      .sort({ createdAt: -1 });
    res.json({ success: true, count: applications.length, applications });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateApplicationStatus = async (req, res) => {
  try {
    const { status, recruiterNote } = req.body;
    const application = await Application.findById(req.params.id)
      .populate("job")
      .populate("applicant", "name email");

    if (!application) return res.status(404).json({ message: "Application not found" });
    if (application.job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    application.status = status || application.status;
    application.recruiterNote = recruiterNote || application.recruiterNote;
    await application.save();

    // Send status update email to job seeker
    if (status) {
      sendEmail(
        application.applicant.email,
        `Application ${status.charAt(0).toUpperCase() + status.slice(1)} — ${application.job.title}`,
        statusUpdateEmail(
          application.applicant.name,
          application.job.title,
          application.job.company,
          status,
          recruiterNote
        )
      );
    }

    res.json({ success: true, application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const withdrawApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ message: "Application not found" });
    if (application.applicant.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }
    await application.deleteOne();
    res.json({ success: true, message: "Application withdrawn" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { applyForJob, getMyApplications, getJobApplicants, updateApplicationStatus, withdrawApplication };