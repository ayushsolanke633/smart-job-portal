import { useState, useEffect } from "react";
import API from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import Loader from "../../components/Loader";
import JobCard from "../../components/JobCard";
import { Link } from "react-router-dom";
import { FiBriefcase, FiFileText, FiStar } from "react-icons/fi";
import toast from "react-hot-toast";

const statusColors = {
  pending: "bg-yellow-100 text-yellow-700",
  reviewed: "bg-blue-100 text-blue-700",
  accepted: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

const SeekerDashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [loadingApps, setLoadingApps] = useState(true);
  const [loadingRec, setLoadingRec] = useState(true);
  const [activeTab, setActiveTab] = useState("applications");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const { data } = await API.get("/applications/my");
        setApplications(data.applications);
      } catch { toast.error("Failed to load applications"); }
      finally { setLoadingApps(false); }
    };

    const fetchRecommended = async () => {
      try {
        const { data } = await API.get("/recommend");
        setRecommended(data.jobs);
      } catch { }
      finally { setLoadingRec(false); }
    };

    fetchApplications();
    fetchRecommended();
  }, []);

  const handleWithdraw = async (id) => {
    if (!window.confirm("Withdraw this application?")) return;
    try {
      await API.delete(`/applications/${id}`);
      setApplications(applications.filter((a) => a._id !== id));
      toast.success("Application withdrawn");
    } catch { toast.error("Failed to withdraw"); }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">
          Welcome, {user?.name} 👋
        </h1>
        <p className="text-gray-500">Track your applications and discover new opportunities</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Applied", value: applications.length, color: "text-indigo-600" },
          { label: "Pending", value: applications.filter((a) => a.status === "pending").length, color: "text-yellow-600" },
          { label: "Accepted", value: applications.filter((a) => a.status === "accepted").length, color: "text-green-600" },
          { label: "Rejected", value: applications.filter((a) => a.status === "rejected").length, color: "text-red-600" },
        ].map((stat, i) => (
          <div key={i} className="card text-center">
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-gray-500 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b mb-6">
        {[
          { key: "applications", label: "My Applications", icon: <FiFileText /> },
          { key: "recommended", label: "Recommended Jobs", icon: <FiStar /> },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 pb-3 px-1 font-medium text-sm border-b-2 transition-colors ${
              activeTab === tab.key
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "applications" && (
        loadingApps ? <Loader /> : applications.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <FiBriefcase size={48} className="mx-auto mb-3 opacity-30" />
            <p>No applications yet. <Link to="/jobs" className="text-indigo-600 underline">Browse Jobs</Link></p>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <div key={app._id} className="card flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-gray-800">{app.job?.title}</h3>
                  <p className="text-indigo-600 text-sm">{app.job?.company}</p>
                  <p className="text-gray-400 text-xs">{app.job?.location} • {app.job?.jobType}</p>
                  {app.recruiterNote && (
                    <p className="text-sm text-gray-500 italic mt-1">Note: {app.recruiterNote}</p>
                  )}
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className={`text-xs font-medium px-3 py-1 rounded-full capitalize ${statusColors[app.status]}`}>
                    {app.status}
                  </span>
                  {app.status === "pending" && (
                    <button
                      onClick={() => handleWithdraw(app._id)}
                      className="text-xs text-red-500 hover:underline"
                    >
                      Withdraw
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {activeTab === "recommended" && (
        loadingRec ? <Loader /> : recommended.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <p>Add skills to your profile to get recommendations.</p>
            <Link to="/profile" className="text-indigo-600 underline mt-2 inline-block">Update Profile</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommended.map((job) => <JobCard key={job._id} job={job} />)}
          </div>
        )
      )}
    </div>
  );
};

export default SeekerDashboard;