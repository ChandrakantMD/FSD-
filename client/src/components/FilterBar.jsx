const FilterBar = ({ filters, onChange, onReset }) => {
  const handleInput = (e) => {
    onChange({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid gap-4 md:grid-cols-4">
        <input
          name="search"
          value={filters.search}
          onChange={handleInput}
          placeholder="Search by title, company, skill"
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
        />
        <input
          name="location"
          value={filters.location}
          onChange={handleInput}
          placeholder="Location"
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
        />
        <input
          name="domain"
          value={filters.domain}
          onChange={handleInput}
          placeholder="Domain"
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
        />
        <input
          name="duration"
          value={filters.duration}
          onChange={handleInput}
          placeholder="Duration"
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
        />
      </div>
      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={onReset}
          className="text-sm font-medium text-slate-500 hover:text-indigo-600"
        >
          Reset filters
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
