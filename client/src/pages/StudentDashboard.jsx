import { useEffect, useMemo, useState } from 'react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import AppLayout from '../components/AppLayout';
import InternshipCard from '../components/InternshipCard';
import FilterBar from '../components/FilterBar';

const defaultFilters = { search: '', location: '', domain: '', duration: '' };

const StudentDashboard = () => {
  const { user } = useAuth();
  const [recommended, setRecommended] = useState([]);
  const [internships, setInternships] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [filters, setFilters] = useState(defaultFilters);
  const [loading, setLoading] = useState(true);

  const loadData = async (activeFilters = filters) => {
    setLoading(true);
    try {
      const [recommendationRes, internshipsRes, bookmarksRes] = await Promise.all([
        api.get('/api/recommendations'),
        api.get('/api/internships', { params: activeFilters }),
        api.get('/api/students/bookmarks'),
      ]);
      setRecommended(recommendationRes.data);
      setInternships(internshipsRes.data);
      setBookmarks(bookmarksRes.data?.map((item) => item._id) || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const timeout = setTimeout(() => {
      loadData(filters);
    }, 400);
    return () => clearTimeout(timeout);
  }, [filters]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleBookmark = async (id) => {
    await api.post(`/api/students/bookmarks/${id}`);
    const { data } = await api.get('/api/students/bookmarks');
    setBookmarks(data.map((item) => item._id));
  };

  const bookmarkedInternships = useMemo(
    () => internships.filter((internship) => bookmarks.includes(internship._id)),
    [internships, bookmarks]
  );

  return (
    <AppLayout>
      <section className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">Hi {user?.name}</h1>
        <p className="text-sm text-slate-500">Here are internships picked for you</p>
      </section>

      <div className="space-y-8">
        <section>
          <h2 className="mb-4 text-lg font-semibold text-slate-900">Top recommendations</h2>
          {recommended.length === 0 ? (
            <p className="text-sm text-slate-500">Complete your profile to see recommendations.</p>
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {recommended.map((item) => (
                <InternshipCard
                  key={item.internship._id}
                  internship={item.internship}
                  matchScore={item.score}
                  onBookmark={handleBookmark}
                  isSaved={bookmarks.includes(item.internship._id)}
                />
              ))}
            </div>
          )}
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">All internships</h2>
              <p className="text-sm text-slate-500">Search and filter to find the best fit</p>
            </div>
            {loading && <p className="text-sm text-slate-400">Refreshing...</p>}
          </div>

          <FilterBar
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(defaultFilters)}
          />

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {internships.map((internship) => (
              <InternshipCard
                key={internship._id}
                internship={internship}
                onBookmark={handleBookmark}
                isSaved={bookmarks.includes(internship._id)}
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-semibold text-slate-900">Saved internships</h2>
          {bookmarkedInternships.length === 0 ? (
            <p className="text-sm text-slate-500">Save internships to revisit them later.</p>
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {bookmarkedInternships.map((internship) => (
                <InternshipCard
                  key={internship._id}
                  internship={internship}
                  onBookmark={handleBookmark}
                  isSaved
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </AppLayout>
  );
};

export default StudentDashboard;
