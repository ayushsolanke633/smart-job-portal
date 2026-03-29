import { useState, useEffect } from "react";
import API from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import Loader from "../../components/Loader";
import { Link, useNavigate } from "react-router-dom";
import {
  FiBriefcase,
  FiUsers,
  FiPlus,
  FiEdit,
  FiTrash2,
  FiMessageCircle,
} from "react-icons/fi";
import toast from "react-hot-toast";

const statusColors = {
  pending: "bg-yellow-100 text-yellow-700",
  reviewed: "bg-blue-100 text-blue-700",
  accepted: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

const RecruiterDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loadingApps, setLoadingApps] = useState(false);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const { data } = await API.get("/jobs/recruiter/myjobs");
      setJobs(data.jobs);
    } catch (err) {
      toast.error("Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  const fetchApplicants = async (jobId) => {
    setSelectedJob(jobId);
    setLoadingApps(true);
    try {
      const { data } = await API.get("/applications/job/" + jobId);
      setApplicants(data.applications);
    } catch (err) {
      toast.error("Failed to load applicants");
    } finally {
      setLoadingApps(false);
    }
  };

  const handleDelete = async (jobId) => {
    if (!window.confirm("Delete this job permanently?")) return;
    try {
      await API.delete("/jobs/" + jobId);
      setJobs(jobs.filter((j) => j._id !== jobId));
      toast.success("Job deleted");
    } catch (err) {
      toast.error("Failed to delete job");
    }
  };

  const handleStatusChange = async (appId, status) => {
    try {
      await API.put("/applications/" + appId + "/status", { status });
      setApplicants(
        applicants.map((a) => (a._id === appId ? { ...a, status } : a))
      );
      toast.success("Application " + status);
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  const renderResumeLink = (applicant) => {
  if (!applicant) return null;
  if (!applicant.resume) return null;
  if (!applicant.resume.url) return null;
  const url = applicant.resume.url;
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="text-xs btn-secondary py-1 px-3"
    >
      View Resume
    </a>
  );
};

  const renderMessageButton = (applicant) => {
    if (!applicant) return null;
    return (
      <button
        onClick={() => navigate("/chat/" + applicant._id)}
        className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-lg hover:bg-indigo-200 flex items-center gap-1"
      >
        <FiMessageCircle size={12} />
        Message
      </button>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Recruiter Dashboard
          </h1>
          <p className="text-gray-500">{user ? user.company || user.name : ""}</p>
        </div>
        <div className="flex gap-3">
          <Link to="/chat" className="btn-secondary flex items-center gap-2">
            <FiMessageCircle size={16} />
            Messages
          </Link>
          <Link to="/post-job" className="btn-primary flex items-center gap-2">
            <FiPlus size={16} />
            Post New Job
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="card text-center">
          <div className="text-3xl font-bold text-indigo-600">
            {jobs.length}
          </div>
          <div className="text-gray-500 flex items-center justify-center gap-1 mt-1">
            <FiBriefcase size={16} />
            Active Jobs
          </div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-purple-600">
            {applicants.length}
          </div>
          <div className="text-gray-500 flex items-center justify-center gap-1 mt-1">
            <FiUsers size={16} />
            Applicants Shown
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* My Jobs */}
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            My Job Postings
          </h2>

          {loading ? (
            <Loader />
          ) : jobs.length === 0 ? (
            <div className="text-center py-12 text-gray-400 border-2 border-dashed rounded-xl">
              <p>No jobs posted yet.</p>
              <Link
                to="/post-job"
                className="text-indigo-600 underline mt-2 inline-block"
              >
                Post your first job
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {jobs.map((job) => (
                <div
                  key={job._id}
                  onClick={() => fetchApplicants(job._id)}
                  className={
                    "card cursor-pointer border-2 transition-colors " +
                    (selectedJob === job._id
                      ? "border-indigo-400"
                      : "border-transparent")
                  }
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {job.title}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {job.location} • {job.jobType}
                      </p>
                    </div>
                    <div
                      className="flex gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Link
                        to={"/edit-job/" + job._id}
                        className="text-indigo-500 hover:text-indigo-700"
                      >
                        <FiEdit size={16} />
                      </Link>
                      <button
                        onClick={() => handleDelete(job._id)}
                        className="text-red-400 hover:text-red-600"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(job.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Applicants Panel */}
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            {selectedJob ? "Applicants" : "Select a job to view applicants"}
          </h2>

          {!selectedJob ? (
            <div className="text-center py-12 text-gray-300 border-2 border-dashed rounded-xl">
              <FiUsers size={48} className="mx-auto mb-2" />
              <p>Click a job to view applicants</p>
            </div>
          ) : loadingApps ? (
            <Loader />
          ) : applicants.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              No applicants yet.
            </div>
          ) : (
            <div className="space-y-3">
              {applicants.map((app) => (
                <div key={app._id} className="card">

                  {/* Applicant Info */}
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-800">
                        {app.applicant ? app.applicant.name : "Unknown"}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {app.applicant ? app.applicant.email : ""}
                      </p>
                      <p className="text-xs text-gray-400">
                        {app.applicant ? app.applicant.experience : ""}
                      </p>
                    </div>
                    <span
                      className={
                        "text-xs font-medium px-2 py-1 rounded-full capitalize " +
                        statusColors[app.status]
                      }
                    >
                      {app.status}
                    </span>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {app.applicant &&
                      app.applicant.skills &&
                      app.applicant.skills.slice(0, 3).map((s, i) => (
                        <span
                          key={i}
                          className="bg-gray-100 text-gray-500 text-xs px-2 py-0.5 rounded"
                        >
                          {s}
                        </span>
                      ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 flex-wrap">
                    {renderResumeLink(app.applicant)}
                    {renderMessageButton(app.applicant)}

                    <button
                      onClick={() => handleStatusChange(app._id, "accepted")}
                      className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-lg hover:bg-green-200"
                    >
                      Accept
                    </button>

                    <button
                      onClick={() => handleStatusChange(app._id, "rejected")}
                      className="text-xs bg-red-100 text-red-700 px-3 py-1 rounded-lg hover:bg-red-200"
                    >
                      Reject
                    </button>

                    <button
                      onClick={() => handleStatusChange(app._id, "reviewed")}
                      className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-lg hover:bg-blue-200"
                    >
                      Mark Reviewed
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default RecruiterDashboard;