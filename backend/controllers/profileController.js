const User = require("../models/User");
const { cloudinary } = require("../config/cloudinary");

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, bio, location, skills, experience, company, website } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });
    if (name) user.name = name;
    if (bio) user.bio = bio;
    if (location) user.location = location;
    if (experience) user.experience = experience;
    if (company) user.company = company;
    if (website) user.website = website;
    if (skills) {
      user.skills = Array.isArray(skills) ? skills : skills.split(",").map((s) => s.trim());
    }
    const updatedUser = await user.save();
    res.json({ success: true, user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const uploadResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "Please upload a file" });
    const user = await User.findById(req.user._id);
    if (user.resume?.publicId) {
      await cloudinary.uploader.destroy(user.resume.publicId, { resource_type: "raw" });
    }
    user.resume = { url: req.file.path, publicId: req.file.filename };
    await user.save();
    res.json({ success: true, message: "Resume uploaded successfully", resume: user.resume });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPublicProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password -resume.publicId");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getProfile, updateProfile, uploadResume, getPublicProfile };