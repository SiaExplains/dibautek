import { auth } from '@/auth';

export default async function ProfilePage() {
  const session = await auth();
  const user = session?.user as { name?: string | null; email?: string | null; bio?: string | null } | undefined;

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">Profile</h2>
      <form className="space-y-5 max-w-md">
        <div>
          <label className="block text-sm font-medium mb-1.5">Full Name</label>
          <input
            type="text"
            defaultValue={user?.name ?? ''}
            className="w-full px-4 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Email</label>
          <input
            type="email"
            defaultValue={user?.email ?? ''}
            disabled
            className="w-full px-4 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm opacity-60"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Bio</label>
          <textarea
            defaultValue={user?.bio ?? ''}
            rows={4}
            className="w-full px-4 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] text-sm resize-none"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-2.5 rounded-lg bg-[var(--color-accent)] text-white font-medium text-sm hover:bg-sky-700 transition-colors"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
