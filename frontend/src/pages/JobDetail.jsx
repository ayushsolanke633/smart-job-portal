import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";
import toast from "react-hot-toast";
import { FiMapPin, FiBriefcase, FiClock, FiDollarSign } from "react-icons/fi";

const JobDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [coverLetter, setCoverLetter] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const { data } = await API.get(`/jobs/${id}`);
        setJob(data.job);
      } catch {
        toast.error("Job not found");
        navigate("/jobs");
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const handleApply = async () => {
    if (!user) return navigate("/login");
    setApplying(true);
    try {
      await API.post(`/applications/${id}`, { coverLetter });
      setApplied(true);
      toast.success("Application submitted successfully!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to apply");
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <Loader />;
  if (!job) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="card mb-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{job.title}</h1>
            <p className="text-indigo-600 font-medium text-lg">{job.company}</p>
          </div>
          <span className="bg-indigo-50 text-indigo-700 text-sm font-medium px-3 py-1 rounded-full">
            {job.jobType}
          </span>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-6">
          <span className="flex items-center gap-1"><FiMapPin /> {job.location}</span>
          {job.experience && <span className="flex items-center gap-1"><FiBriefcase /> {job.experience}</span>}
          {job.salary?.min && (
            <span className="flex items-center gap-1">
              <FiDollarSign />
              {job.salary.currency} {job.salary.min.toLocaleString()} - {job.salary.max?.toLocaleString()}
            </span>
          )}
          <span className="flex items-center gap-1">
            <FiClock /> {new Date(job.createdAt).toLocaleDateString()}
          </span>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {job.skills?.map((skill, i) => (
            <span key={i} className="bg-gray-100 text-gray-600 text-sm px-3 py-1 rounded-md">
              {skill}
            </span>
          ))}
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-800 mb-2">Job Description</h3>
          <p className="text-gray-600 whitespace-pre-line">{job.description}</p>
        </div>

        {job.requirements && (
          <div className="mb-6">
            <h3 className="font-semibold text-gray-800 mb-2">Requirements</h3>
            <p className="text-gray-600 whitespace-pre-line">{job.requirements}</p>
          </div>
        )}

        {/* Apply Section — only for job seekers */}
        {user?.role === "jobseeker" && (
          <div className="border-t pt-6 mt-6">
            {applied ? (
              <div className="bg-green-50 text-green-700 p-4 rounded-lg text-center font-medium">
                ✅ You have applied for this job!
              </div>
            ) : (
              <>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cover Letter (optional)
                </label>
                <textarea
                  rows={4}
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  placeholder="Tell the recruiter why you're a great fit..."
                  className="input-field mb-4"
                />
                <button
                  onClick={handleApply}
                  disabled={applying}
                  className="btn-primary w-full"
                >
                  {applying ? "Applying..." : "Apply Now"}
                </button>
              </>
            )}
          </div>
        )}

        {!user && (
          <div className="border-t pt-4 mt-4 text-center">
            <p className="text-gray-500 mb-3">Login to apply for this job</p>
            <button onClick={() => navigate("/login")} className="btn-primary">
              Login to Apply
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDetail;