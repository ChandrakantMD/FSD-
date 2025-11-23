import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import AppLayout from '../components/AppLayout';
import api from '../api/client';

const InternshipDetail = () => {
  const { id } = useParams();
  const [internship, setInternship] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInternship = async () => {
      const { data } = await api.get(`/api/internships/${id}`);
      setInternship(data);
      setLoading(false);
    };
    fetchInternship();
  }, [id]);

  if (loading) {
    return (
      <AppLayout>
        <p>Loading...</p>
      </AppLayout>
    );
  }

  if (!internship) {
    return (
      <AppLayout>
        <p>Internship not found</p>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-medium text-indigo-600">{internship.company}</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">{internship.title}</h1>
        <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
          <span>📍 {internship.location}</span>
          <span>⏳ {internship.duration}</span>
          {internship.domain && <span>🏷️ {internship.domain}</span>}
          {internship.stipend && <span>💰 {internship.stipend}</span>}
        </div>

        <section className="mt-8 space-y-3 text-slate-600">
          <h2 className="text-lg font-semibold text-slate-900">About the role</h2>
          <p>{internship.description}</p>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold text-slate-900">Required skills</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {internship.requiredSkills.map((skill) => (
              <span key={skill} className="rounded-full bg-slate-100 px-4 py-1 text-sm text-slate-700">
                {skill}
              </span>
            ))}
          </div>
        </section>
      </div>
    </AppLayout>
  );
};

export default InternshipDetail;
