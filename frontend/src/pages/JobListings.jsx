import { useState, useEffect } from "react";
import API from "../api/axios";
import JobCard from "../components/JobCard";
import FilterBar from "../components/FilterBar";
import Loader from "../components/Loader";

const JobListings = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [filters, setFilters] = useState({});

  const fetchJobs = async (filterParams = {}, page = 1) => {
    setLoading(true);
    try {
      const params = { ...filterParams, page };
      const { data } = await API.get("/jobs", { params });
      setJobs(data.jobs);
      setPagination({ page: data.page, pages: data.pages, total: data.total });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchJobs(); }, []);

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
    fetchJobs(newFilters, 1);
  };

  const handlePage = (newPage) => fetchJobs(filters, newPage);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Browse Jobs</h1>
      <p className="text-gray-500 mb-6">{pagination.total} opportunities available</p>

      <FilterBar onFilter={handleFilter} />

      {loading ? (
        <Loader />
      ) : jobs.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-xl">No jobs found. Try different filters.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => <JobCard key={job._id} job={job} />)}
          </div>

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => handlePage(p)}
                  className={`px-4 py-2 rounded-lg border font-medium ${
                    p === pagination.page
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "border-gray-300 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default JobListings;