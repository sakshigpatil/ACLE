import { useEffect, useState } from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { RoleBadge } from '../components/RoleBadge';
import { deleteUser, listUsers, setUserStatus } from '../services/userService';
import type { AuthUser } from '../services/authService';

export function AdminDashboardPage() {
  const [users, setUsers] = useState<AuthUser[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadUsers() {
    setLoading(true);
    setError('');
    try {
      const response = await listUsers({ search, limit: 20 });
      setUsers(response.items);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load users');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadUsers();
  }, []);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-glow backdrop-blur">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-slate-500 uppercase">Administration</p>
            <h2 className="mt-2 text-3xl font-black text-white">User directory</h2>
          </div>
          <div className="flex gap-3">
            <Input label="Search users" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="email, role, or id" />
            <Button className="self-end" onClick={() => void loadUsers()}>
              Search
            </Button>
          </div>
        </div>
      </section>

      {error ? <p className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{error}</p> : null}
      <section className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-glow backdrop-blur">
        {loading ? (
          <p className="text-sm text-slate-400">Loading users...</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm text-slate-300">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-3 pr-4">User</th>
                  <th className="py-3 pr-4">Role</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 pr-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-slate-900">
                    <td className="py-4 pr-4">
                      <p className="font-semibold text-white">{user.email}</p>
                      <p className="text-xs text-slate-500">ID #{user.id}</p>
                    </td>
                    <td className="py-4 pr-4">
                      <RoleBadge role={user.role?.name ?? null} />
                    </td>
                    <td className="py-4 pr-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${user.is_active ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300'}`}>
                        {user.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="py-4 pr-4">
                      <div className="flex flex-wrap gap-2">
                        <Button variant="secondary" onClick={async () => { await setUserStatus(user.id, !user.is_active); await loadUsers(); }}>
                          {user.is_active ? 'Deactivate' : 'Activate'}
                        </Button>
                        <Button variant="danger" onClick={async () => { await deleteUser(user.id); await loadUsers(); }}>
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
