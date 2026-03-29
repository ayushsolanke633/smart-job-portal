const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    // Conversation between two users
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    // Track if message has been read
    isRead: {
      type: Boolean,
      default: false,
    },
    // Link to job context (optional)
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
    },
  },
  { timestamps: true }
);

// Index for faster conversation queries
messageSchema.index({ sender: 1, receiver: 1 });

module.exports = mongoose.model("Message", messageSchema);