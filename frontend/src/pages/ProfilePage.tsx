import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { RoleBadge } from '../components/RoleBadge';
import { useAuth } from '../hooks/useAuth';
import { getProfile } from '../services/profileService';

export function ProfilePage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    void getProfile()
      .then(setProfile)
      .catch(() => setProfile(null));
  }, []);

  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-glow backdrop-blur">
        <div className="flex items-center gap-4">
          <div className="grid h-20 w-20 place-items-center rounded-3xl bg-cyan-400/15 text-2xl font-black text-cyan-200">
            {user?.email?.slice(0, 1).toUpperCase()}
          </div>
          <div>
            <h2 className="text-2xl font-black text-white">{user?.email}</h2>
            <div className="mt-2 flex items-center gap-3">
              <RoleBadge role={user?.role?.name ?? null} />
              <span className="text-sm text-slate-400">{user?.is_verified ? 'Verified' : 'Verification pending'}</span>
            </div>
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <Link to="/profile/edit">
            <Button>Edit profile</Button>
          </Link>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-glow backdrop-blur">
        <p className="text-xs font-semibold tracking-[0.24em] text-slate-500 uppercase">Profile details</p>
        <div className="mt-4 space-y-4 text-sm text-slate-300">
          {profile ? (
            <>
              <p><span className="font-semibold text-white">Name:</span> {(profile.full_name as string) ?? 'Not set'}</p>
              <p><span className="font-semibold text-white">Headline:</span> {(profile.headline as string) ?? 'Not set'}</p>
              <p><span className="font-semibold text-white">Bio:</span> {(profile.professional_bio as string) ?? 'Not set'}</p>
              <p><span className="font-semibold text-white">Location:</span> {(profile.location as string) ?? 'Not set'}</p>
              <p><span className="font-semibold text-white">Skills:</span> {Array.isArray(profile.skills) ? (profile.skills as string[]).join(', ') : 'Not set'}</p>
            </>
          ) : (
            <p className="text-slate-400">No profile has been created yet. Use the edit form to create one.</p>
          )}
        </div>
      </section>
    </div>
  );
}
