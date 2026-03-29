const Job = require("../models/Job");
const User = require("../models/User");

const getRecommendedJobs = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user.skills || user.skills.length === 0) {
      const jobs = await Job.find({ isActive: true })
        .sort({ createdAt: -1 }).limit(10)
        .populate("postedBy", "name company");
      return res.json({ success: true, jobs, message: "Add skills for personalized recommendations" });
    }
    const userSkills = user.skills.map((s) => s.toLowerCase());
    const allJobs = await Job.find({ isActive: true }).populate("postedBy", "name company");
    const scored = allJobs
      .map((job) => {
        const jobSkills = job.skills.map((s) => s.toLowerCase());
        const matchCount = jobSkills.filter((skill) => userSkills.includes(skill)).length;
        return { job, matchCount };
      })
      .filter((item) => item.matchCount > 0)
      .sort((a, b) => b.matchCount - a.matchCount)
      .slice(0, 10)
      .map((item) => ({ ...item.job.toObject(), matchScore: item.matchCount }));
    res.json({ success: true, jobs: scored });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getRecommendedJobs };