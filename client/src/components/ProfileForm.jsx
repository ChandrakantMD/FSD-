import { useEffect, useState } from 'react';

const initialProfile = {
  name: '',
  education: '',
  skills: '',
  preferredDomain: '',
  preferredLocation: '',
  resumeLink: '',
};

const ProfileForm = ({ profile, onSubmit, submitting }) => {
  const [form, setForm] = useState({
    ...initialProfile,
    ...profile,
    skills: (profile?.skills || []).join(', '),
  });

  useEffect(() => {
    setForm({
      ...initialProfile,
      ...profile,
      skills: (profile?.skills || []).join(', '),
    });
  }, [profile]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      skills: form.skills
        .split(',')
        .map((skill) => skill.trim())
        .filter(Boolean),
    };
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-sm font-medium text-slate-600">Full name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-600">Education</label>
        <input
          name="education"
          value={form.education}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-600">Skills (comma separated)</label>
        <input
          name="skills"
          value={form.skills}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
          placeholder="React, Node.js, MongoDB"
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-slate-600">Preferred domain</label>
          <input
            name="preferredDomain"
            value={form.preferredDomain}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-600">Preferred location</label>
          <input
            name="preferredLocation"
            value={form.preferredLocation}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
          />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-slate-600">Resume link</label>
        <input
          name="resumeLink"
          value={form.resumeLink}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
          placeholder="https://"
        />
      </div>
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
        >
          {submitting ? 'Saving...' : 'Save profile'}
        </button>
      </div>
    </form>
  );
};

export default ProfileForm;
