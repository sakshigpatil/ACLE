import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useAuth } from '../hooks/useAuth';

export function RegisterPage() {
  const { register } = useAuth();
  const [form, setForm] = useState({ full_name: '', email: '', password: '', role: 'student' as 'student' | 'instructor' });
  const [message, setMessage] = useState('');
  const [verificationToken, setVerificationToken] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const result = await register(form);
      setMessage(`Account created for ${result.user.email}.`);
      if (result.verificationToken) {
        setVerificationToken(result.verificationToken);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to register');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-[0.24em] text-slate-500 uppercase">Create account</p>
        <h2 className="mt-2 text-3xl font-black text-white">Join ACLE</h2>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input label="Full name" value={form.full_name} onChange={(event) => setForm((current) => ({ ...current, full_name: event.target.value }))} placeholder="Amina Khan" required />
        <Input label="Email" type="email" value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} placeholder="student@acle.edu" required />
        <Input label="Password" type="password" value={form.password} onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))} placeholder="At least 8 characters" required />
        <label className="flex flex-col gap-2 text-sm text-slate-200">
          <span className="font-medium text-slate-300">Role</span>
          <select
            className="rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
            value={form.role}
            onChange={(event) => setForm((current) => ({ ...current, role: event.target.value as 'student' | 'instructor' }))}
          >
            <option value="student">Student</option>
            <option value="instructor">Instructor</option>
          </select>
        </label>
        {error ? <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</p> : null}
        {message ? <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{message}</p> : null}
        {verificationToken ? <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs break-all text-amber-100">Verification token: {verificationToken}</p> : null}
        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? 'Creating account...' : 'Register'}
        </Button>
      </form>

      <p className="text-sm text-slate-400">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-cyan-300 hover:text-cyan-200">
          Login
        </Link>
      </p>
    </div>
  );
}
