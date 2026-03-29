import { useState } from "react";
import { FiSearch } from "react-icons/fi";

const FilterBar = ({ onFilter }) => {
  const [filters, setFilters] = useState({
    keyword: "", location: "", jobType: "",
  });

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter(filters);
  };

  const handleReset = () => {
    const reset = { keyword: "", location: "", jobType: "" };
    setFilters(reset);
    onFilter(reset);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-xl p-4 mb-6 flex flex-wrap gap-3 items-end">
      <div className="flex-1 min-w-[180px]">
        <label className="block text-sm font-medium text-gray-700 mb-1">Keyword</label>
        <div className="relative">
          <FiSearch className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            name="keyword"
            value={filters.keyword}
            onChange={handleChange}
            placeholder="React, Python, Design..."
            className="input-field pl-9"
          />
        </div>
      </div>

      <div className="flex-1 min-w-[140px]">
        <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
        <input
          type="text"
          name="location"
          value={filters.location}
          onChange={handleChange}
          placeholder="Mumbai, Remote..."
          className="input-field"
        />
      </div>

      <div className="flex-1 min-w-[140px]">
        <label className="block text-sm font-medium text-gray-700 mb-1">Job Type</label>
        <select name="jobType" value={filters.jobType} onChange={handleChange} className="input-field">
          <option value="">All Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Remote">Remote</option>
          <option value="Internship">Internship</option>
          <option value="Contract">Contract</option>
        </select>
      </div>

      <div className="flex gap-2">
        <button type="submit" className="btn-primary">Search</button>
        <button type="button" onClick={handleReset} className="btn-secondary">Reset</button>
      </div>
    </form>
  );
};

export default FilterBar;