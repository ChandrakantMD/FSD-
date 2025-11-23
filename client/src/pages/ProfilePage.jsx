import { useState } from 'react';
import AppLayout from '../components/AppLayout';
import ProfileForm from '../components/ProfileForm';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user, refreshProfile } = useAuth();
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (payload) => {
    setSaving(true);
    setMessage('');
    try {
      await api.put('/api/students/me', payload);
      await refreshProfile();
      setMessage('Profile updated successfully');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout>
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Student profile</h1>
        <p className="text-sm text-slate-500">Keep your preferences up to date for better matches</p>

        <div className="mt-6">
          <ProfileForm profile={user} onSubmit={handleSubmit} submitting={saving} />
          {message && <p className="mt-4 text-sm text-green-600">{message}</p>}
        </div>
      </div>
    </AppLayout>
  );
};

export default ProfilePage;
