import { Link } from 'react-router-dom';

const InternshipCard = ({ internship, matchScore, onBookmark, isSaved }) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{internship.title}</h3>
          <p className="text-sm text-slate-500">{internship.company}</p>
        </div>
        {typeof matchScore === 'number' && (
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
            {Math.round(matchScore)}% match
          </span>
        )}
      </div>
      <p className="mt-3 line-clamp-2 text-sm text-slate-600">{internship.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {(internship.requiredSkills || []).map((skill) => (
          <span key={skill} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">
            {skill}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500">
        <span>📍 {internship.location}</span>
        <span>⏳ {internship.duration}</span>
        {internship.stipend && <span>💰 {internship.stipend}</span>}
      </div>
      <div className="mt-5 flex items-center justify-between">
        <Link
          to={`/internships/${internship._id}`}
          className="text-sm font-semibold text-indigo-600 hover:underline"
        >
          View details
        </Link>
        {onBookmark && (
          <button
            type="button"
            onClick={() => onBookmark(internship._id)}
            className={`rounded-full border px-4 py-1 text-sm font-medium transition ${
              isSaved
                ? 'border-indigo-200 bg-indigo-50 text-indigo-600'
                : 'border-slate-200 text-slate-600 hover:border-indigo-200 hover:text-indigo-600'
            }`}
          >
            {isSaved ? 'Saved' : 'Save'}
          </button>
        )}
      </div>
    </div>
  );
};

export default InternshipCard;
