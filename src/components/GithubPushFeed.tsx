import { useEffect, useState } from 'react';

interface PushEvent {
  id: string;
  repo: { name: string };
  created_at: string;
  payload: {
    commits?: { sha: string; message: string }[];
  };
}

export function GithubPushFeed({ username }: { username: string }) {
  const [pushes, setPushes] = useState<PushEvent[]>([]);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  fetch(`https://github.com{username}/events/public?per_page=100`)
    .then(async (res) => {
      const data = await res.json();
      if (!res.ok) {
        console.error('GitHub API Error:', data.message);
        return;
      }
      if (Array.isArray(data)) {
        const pushEvents = data.filter((event) => event.type === 'PushEvent');
        setPushes(pushEvents);
      }
    })
    .catch((err) => console.error('Fetch failed:', err))
    .finally(() => setLoading(false));
}, [username]);

  if (loading) return <p>Loading pushes...</p>;
  if (pushes.length === 0) return <p>No recent public pushes found.</p>;

  return (
    <div className="space-y-3">
      {pushes.map((push) => (
        <div key={push.id} className="p-4 border rounded bg-neutral-900 text-white">
          <div className="flex justify-between text-sm text-neutral-400">
            <span>{push.repo.name}</span>
            <span>{new Date(push.created_at).toLocaleDateString()}</span>
          </div>
          <ul className="mt-2 text-sm">
            {push.payload.commits?.map((commit) => (
              <li key={commit.sha}>• {commit.message}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
