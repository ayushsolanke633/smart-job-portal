import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/axios";
import toast from "react-hot-toast";

const jobTypes = ["Full-time", "Part-time", "Contract", "Internship", "Remote"];

const PostJob = () => {
  const { id } = useParams(); // present when editing
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [form, setForm] = useState({
    title: "", company: "", description: "", requirements: "",
    skills: "", location: "", jobType: "Full-time",
    experience: "", salaryMin: "", salaryMax: "",
  });
  const [loading, setLoading] = useState(false);

  // Load existing job data when editing
  useEffect(() => {
    if (isEditing) {
      const fetchJob = async () => {
        try {
          const { data } = await API.get(`/jobs/${id}`);
          const job = data.job;
          setForm({
            title: job.title || "",
            company: job.company || "",
            description: job.description || "",
            requirements: job.requirements || "",
            skills: job.skills?.join(", ") || "",
            location: job.location || "",
            jobType: job.jobType || "Full-time",
            experience: job.experience || "",
            salaryMin: job.salary?.min || "",
            salaryMax: job.salary?.max || "",
          });
        } catch { toast.error("Failed to load job"); }
      };
      fetchJob();
    }
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      ...form,
      skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
      salary: {
        min: Number(form.salaryMin) || 0,
        max: Number(form.salaryMax) || 0,
        currency: "INR",
      },
    };

    try {
      if (isEditing) {
        await API.put(`/jobs/${id}`, payload);
        toast.success("Job updated!");
      } else {
        await API.post("/jobs", payload);
        toast.success("Job posted!");
      }
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save job");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        {isEditing ? "Edit Job" : "Post a New Job"}
      </h1>

      <form onSubmit={handleSubmit} className="card space-y-4">
        {[
          { label: "Job Title *", name: "title", placeholder: "Senior React Developer" },
          { label: "Company *", name: "company", placeholder: "Acme Corp" },
          { label: "Location *", name: "location", placeholder: "Mumbai / Remote" },
          { label: "Experience", name: "experience", placeholder: "2-4 years" },
        ].map((f) => (
          <div key={f.name}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
            <input
              type="text" name={f.name} required={f.label.includes("*")}
              value={form[f.name]} onChange={handleChange}
              placeholder={f.placeholder} className="input-field"
            />
          </div>
        ))}

        {/* Job Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Job Type</label>
          <select name="jobType" value={form.jobType} onChange={handleChange} className="input-field">
            {jobTypes.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>

        {/* Salary Range */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Min Salary (INR)</label>
            <input
              type="number" name="salaryMin"
              value={form.salaryMin} onChange={handleChange}
              placeholder="500000" className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Max Salary (INR)</label>
            <input
              type="number" name="salaryMax"
              value={form.salaryMax} onChange={handleChange}
              placeholder="1000000" className="input-field"
            />
          </div>
        </div>

        {/* Skills */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Required Skills (comma-separated)</label>
          <input
            type="text" name="skills"
            value={form.skills} onChange={handleChange}
            placeholder="React, Node.js, MongoDB" className="input-field"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Job Description *</label>
          <textarea
            name="description" rows={5} required
            value={form.description} onChange={handleChange}
            placeholder="Describe the role, responsibilities..."
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Requirements</label>
          <textarea
            name="requirements" rows={4}
            value={form.requirements} onChange={handleChange}
            placeholder="Must-have qualifications, education..."
            className="input-field"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading} className="btn-primary flex-1">
            {loading ? "Saving..." : isEditing ? "Update Job" : "Post Job"}
          </button>
          <button type="button" onClick={() => navigate("/dashboard")} className="btn-secondary flex-1">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostJob;