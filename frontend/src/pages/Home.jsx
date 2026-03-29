import { Link } from "react-router-dom";
import { FiSearch, FiUsers, FiBriefcase, FiTrendingUp } from "react-icons/fi";

const stats = [
  { icon: <FiBriefcase size={28} />, label: "Jobs Posted", value: "10,000+" },
  { icon: <FiUsers size={28} />, label: "Companies", value: "500+" },
  { icon: <FiTrendingUp size={28} />, label: "Placements", value: "8,000+" },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 pt-20 pb-16 text-center">
        <h1 className="text-5xl font-bold text-gray-800 mb-4 leading-tight">
          Find Your <span className="text-indigo-600">Dream Job</span> Today
        </h1>
        <p className="text-xl text-gray-500 mb-8 max-w-2xl mx-auto">
          Connect with top companies and opportunities that match your skills.
          Your next career move starts here.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link to="/jobs" className="btn-primary flex items-center gap-2 text-base px-6 py-3">
            <FiSearch /> Browse Jobs
          </Link>
          <Link to="/register" className="btn-secondary text-base px-6 py-3">
            Post a Job
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-4xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="card text-center">
              <div className="text-indigo-600 flex justify-center mb-2">{s.icon}</div>
              <div className="text-3xl font-bold text-gray-800">{s.value}</div>
              <div className="text-gray-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;