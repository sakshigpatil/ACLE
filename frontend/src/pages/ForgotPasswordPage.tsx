import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { forgotPassword } from '../services/authService';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [token, setToken] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const result = await forgotPassword(email);
      setMessage(result.message);
      setToken(result.reset_token ?? '');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to process request');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-[0.24em] text-slate-500 uppercase">Password recovery</p>
        <h2 className="mt-2 text-3xl font-black text-white">Forgot password</h2>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input label="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="student@acle.edu" required />
        {error ? <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</p> : null}
        {message ? <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{message}</p> : null}
        {token ? <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs break-all text-amber-100">Reset token: {token}</p> : null}
        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? 'Sending...' : 'Send reset link'}
        </Button>
      </form>

      <p className="text-sm text-slate-400">
        Remembered your password?{' '}
        <Link to="/login" className="font-semibold text-cyan-300 hover:text-cyan-200">
          Login
        </Link>
      </p>
    </div>
  );
}
