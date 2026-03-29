import { Link } from "react-router-dom";
import { FiMapPin, FiBriefcase, FiClock } from "react-icons/fi";

const JobCard = ({ job }) => {
  // Format date nicely
  const posted = new Date(job.createdAt).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });

  return (
    <div className="card border border-gray-100">
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-lg text-gray-800">{job.title}</h3>
          <p className="text-indigo-600 font-medium">{job.company}</p>
        </div>
        <span className="bg-indigo-50 text-indigo-700 text-xs font-medium px-3 py-1 rounded-full">
          {job.jobType}
        </span>
      </div>

      {/* Meta */}
      <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
        <span className="flex items-center gap-1">
          <FiMapPin size={14} /> {job.location}
        </span>
        {job.experience && (
          <span className="flex items-center gap-1">
            <FiBriefcase size={14} /> {job.experience}
          </span>
        )}
        <span className="flex items-center gap-1">
          <FiClock size={14} /> {posted}
        </span>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mb-4">
        {job.skills?.slice(0, 4).map((skill, i) => (
          <span
            key={i}
            className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-md"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* CTA */}
      <Link
        to={`/jobs/${job._id}`}
        className="btn-primary text-sm inline-block text-center w-full"
      >
        View Details
      </Link>
    </div>
  );
};

export default JobCard;