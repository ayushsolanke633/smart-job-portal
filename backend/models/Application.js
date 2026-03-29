const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },
    resumeUrl: { type: String },
    coverLetter: { type: String, maxlength: 1000 },
    status: {
      type: String,
      enum: ["pending", "reviewed", "accepted", "rejected"],
      default: "pending",
    },
    recruiterNote: { type: String },
  },
  { timestamps: true }
);

// Prevent duplicate applications
applicationSchema.index({ applicant: 1, job: 1 }, { unique: true });

module.exports = mongoose.model("Application", applicationSchema);