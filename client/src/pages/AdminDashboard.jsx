import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppLayout from '../components/AppLayout';
import api from '../api/client';

const AdminDashboard = () => {
  const [internships, setInternships] = useState([]);
  const [students, setStudents] = useState([]);

  const loadData = async () => {
    const [internshipsRes, studentsRes] = await Promise.all([
      api.get('/api/internships'),
      api.get('/api/students'),
    ]);
    setInternships(internshipsRes.data);
    setStudents(studentsRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const deleteInternship = async (id) => {
    await api.delete(`/api/internships/${id}`);
    loadData();
  };

  return (
    <AppLayout>
      <div className="space-y-10">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Internship postings</h2>
              <p className="text-sm text-slate-500">Add, edit or remove internships</p>
            </div>
            <Link
              to="/admin/internships/new"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
            >
              Add internship
            </Link>
          </div>

          <div className="divide-y divide-slate-200">
            {internships.map((internship) => (
              <div key={internship._id} className="flex flex-wrap items-center justify-between py-4">
                <div>
                  <p className="font-semibold text-slate-900">{internship.title}</p>
                  <p className="text-sm text-slate-500">{internship.company}</p>
                </div>
                <div className="flex gap-3">
                  <Link
                    to={`/admin/internships/${internship._id}`}
                    className="text-sm font-medium text-indigo-600"
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => deleteInternship(internship._id)}
                    className="text-sm font-medium text-rose-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
            {internships.length === 0 && (
              <p className="py-4 text-sm text-slate-500">No internships available yet.</p>
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Student profiles</h2>
          <p className="mb-4 text-sm text-slate-500">Quick overview of students in the system</p>

          <div className="space-y-4">
            {students.map((student) => (
              <div key={student._id} className="rounded-xl border border-slate-200 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">{student.name}</p>
                    <p className="text-sm text-slate-500">{student.email}</p>
                  </div>
                  <p className="text-sm text-slate-500">{student.education}</p>
                </div>
                {student.skills?.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {student.skills.map((skill) => (
                      <span key={skill} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {students.length === 0 && (
              <p className="text-sm text-slate-500">No student profiles available yet.</p>
            )}
          </div>
        </section>
      </div>
    </AppLayout>
  );
};

export default AdminDashboard;
