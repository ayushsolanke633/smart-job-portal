import { useState, useEffect } from "react";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import Loader from "../components/Loader";

const Profile = () => {
  const { user, refreshUser } = useAuth();
  const [form, setForm] = useState({
    name: "", bio: "", location: "", skills: "", experience: "", company: "", website: "",
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        bio: user.bio || "",
        location: user.location || "",
        skills: user.skills?.join(", ") || "",
        experience: user.experience || "",
        company: user.company || "",
        website: user.website || "",
      });
    }
  }, [user]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.put("/profile", form);
      await refreshUser();
      toast.success("Profile updated!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  const handleResumeUpload = async () => {
    if (!resumeFile) return toast.error("Please select a file");
    const formData = new FormData();
    formData.append("resume", resumeFile);
    setUploading(true);
    try {
      await API.post("/profile/resume", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      await refreshUser();
      toast.success("Resume uploaded!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Profile</h1>

      <form onSubmit={handleProfileUpdate} className="card space-y-4 mb-6">
        <h2 className="font-semibold text-gray-700">Personal Information</h2>

        {[
          { label: "Full Name", name: "name", type: "text" },
          { label: "Location", name: "location", type: "text", placeholder: "Mumbai, India" },
          { label: "Experience", name: "experience", type: "text", placeholder: "2 years" },
          ...(user?.role === "recruiter"
            ? [
                { label: "Company", name: "company", type: "text" },
                { label: "Website", name: "website", type: "url", placeholder: "https://..." },
              ]
            : []),
        ].map((field) => (
          <div key={field.name}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
            <input
              type={field.type} name={field.name}
              value={form[field.name]} onChange={handleChange}
              placeholder={field.placeholder || ""}
              className="input-field"
            />
          </div>
        ))}

        {user?.role === "jobseeker" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Skills (comma-separated)
            </label>
            <input
              type="text" name="skills"
              value={form.skills} onChange={handleChange}
              placeholder="React, Node.js, MongoDB"
              className="input-field"
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
          <textarea
            name="bio" rows={3}
            value={form.bio} onChange={handleChange}
            placeholder="Tell us about yourself..."
            className="input-field"
          />
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>

      {/* Resume Upload — Job Seeker only */}
      {user?.role === "jobseeker" && (
        <div className="card">
          <h2 className="font-semibold text-gray-700 mb-4">Resume</h2>

          {user?.resume?.url && (
            <div className="mb-4 p-3 bg-green-50 rounded-lg flex justify-between items-center">
              <span className="text-sm text-green-700">✅ Resume uploaded</span>
              <a href={user.resume.url} target="_blank" rel="noreferrer"
                className="text-sm text-indigo-600 underline">View</a>
            </div>
          )}

          <input
            type="file" accept=".pdf,.doc,.docx"
            onChange={(e) => setResumeFile(e.target.files[0])}
            className="block w-full text-sm text-gray-500 mb-3 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
          />
          <button
            onClick={handleResumeUpload} disabled={uploading}
            className="btn-primary"
          >
            {uploading ? "Uploading..." : "Upload Resume"}
          </button>
        </div>
      )}
    </div>
  );
};

export default Profile;