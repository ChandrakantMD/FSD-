import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AppLayout from '../components/AppLayout';
import api from '../api/client';

const mapToFormState = (data = {}) => ({
  title: data.title || '',
  company: data.company || '',
  description: data.description || '',
  requiredSkills: Array.isArray(data.requiredSkills) ? data.requiredSkills.join(', ') : data.requiredSkills || '',
  location: data.location || '',
  duration: data.duration || '',
  domain: data.domain || '',
  stipend: data.stipend || '',
});

const InternshipFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  const [form, setForm] = useState(mapToFormState());
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEditing) return;
    const loadInternship = async () => {
      const { data } = await api.get(`/api/internships/${id}`);
      setForm(mapToFormState(data));
    };
    loadInternship();
  }, [id, isEditing]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      title: form.title,
      company: form.company,
      description: form.description,
      location: form.location,
      duration: form.duration,
      domain: form.domain,
      stipend: form.stipend,
      requiredSkills: form.requiredSkills
        .split(',')
        .map((skill) => skill.trim())
        .filter(Boolean),
    };

    if (isEditing) {
      await api.put(`/api/internships/${id}`, payload);
    } else {
      await api.post('/api/internships', payload);
    }
    setSaving(false);
    navigate('/admin');
  };

  return (
    <AppLayout>
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">
          {isEditing ? 'Edit internship' : 'Add new internship'}
        </h1>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-slate-600">Title</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Company</label>
              <input
                name="company"
                value={form.company}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                required
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
              rows={4}
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600">Required skills</label>
            <input
              name="requiredSkills"
              value={form.requiredSkills}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
              placeholder="React, Node.js"
              required
            />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="text-sm font-medium text-slate-600">Location</label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Duration</label>
              <input
                name="duration"
                value={form.duration}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600">Domain</label>
              <input
                name="domain"
                value={form.domain}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600">Stipend (optional)</label>
            <input
              name="stipend"
              value={form.stipend}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
};

export default InternshipFormPage;
