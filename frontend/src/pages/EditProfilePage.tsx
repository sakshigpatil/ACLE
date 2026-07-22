import { FormEvent, useEffect, useState } from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { getProfile, updateProfile } from '../services/profileService';

const emptyForm = {
  full_name: '',
  headline: '',
  professional_bio: '',
  profile_picture_url: '',
  skills: '',
  location: '',
  github: '',
  linkedin: '',
  website: '',
};

export function EditProfilePage() {
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    void getProfile()
      .then((profile) => {
        setForm({
          full_name: (profile.full_name as string) ?? '',
          headline: (profile.headline as string) ?? '',
          professional_bio: (profile.professional_bio as string) ?? '',
          profile_picture_url: (profile.profile_picture_url as string) ?? '',
          skills: Array.isArray(profile.skills) ? profile.skills.join(', ') : '',
          location: (profile.location as string) ?? '',
          github: (profile.social_links?.github as string) ?? '',
          linkedin: (profile.social_links?.linkedin as string) ?? '',
          website: (profile.social_links?.website as string) ?? '',
        });
      })
      .catch(() => setForm(emptyForm));
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const skills = form.skills.split(',').map((skill) => skill.trim()).filter(Boolean);
      const social_links = {
        github: form.github.trim(),
        linkedin: form.linkedin.trim(),
        website: form.website.trim(),
      };
      await updateProfile({
        full_name: form.full_name || null,
        headline: form.headline || null,
        professional_bio: form.professional_bio || null,
        profile_picture_url: form.profile_picture_url || null,
        skills,
        social_links,
        location: form.location || null,
      });
      setMessage('Profile saved successfully.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save profile');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-glow backdrop-blur">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.24em] text-slate-500 uppercase">Profile editor</p>
          <h2 className="mt-2 text-3xl font-black text-white">Edit your profile</h2>
        </div>
      </div>

      <form className="mt-6 grid gap-4 lg:grid-cols-2" onSubmit={handleSubmit}>
        <Input label="Full name" value={form.full_name} onChange={(event) => setForm((current) => ({ ...current, full_name: event.target.value }))} />
        <Input label="Headline" value={form.headline} onChange={(event) => setForm((current) => ({ ...current, headline: event.target.value }))} />
        <Input label="Profile picture URL" value={form.profile_picture_url} onChange={(event) => setForm((current) => ({ ...current, profile_picture_url: event.target.value }))} />
        <Input label="Location" value={form.location} onChange={(event) => setForm((current) => ({ ...current, location: event.target.value }))} />
        <label className="flex flex-col gap-2 text-sm text-slate-200 lg:col-span-2">
          <span className="font-medium text-slate-300">Professional bio</span>
          <textarea
            className="min-h-32 rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
            value={form.professional_bio}
            onChange={(event) => setForm((current) => ({ ...current, professional_bio: event.target.value }))}
          />
        </label>
        <Input label="Skills (comma separated)" value={form.skills} onChange={(event) => setForm((current) => ({ ...current, skills: event.target.value }))} />
        <Input label="GitHub" value={form.github} onChange={(event) => setForm((current) => ({ ...current, github: event.target.value }))} />
        <Input label="LinkedIn" value={form.linkedin} onChange={(event) => setForm((current) => ({ ...current, linkedin: event.target.value }))} />
        <Input label="Website" value={form.website} onChange={(event) => setForm((current) => ({ ...current, website: event.target.value }))} />

        {error ? <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200 lg:col-span-2">{error}</p> : null}
        {message ? <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200 lg:col-span-2">{message}</p> : null}

        <div className="lg:col-span-2">
          <Button type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : 'Save profile'}
          </Button>
        </div>
      </form>
    </section>
  );
}
