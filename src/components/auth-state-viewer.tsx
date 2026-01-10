'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Session } from '@supabase/supabase-js';

export default function AuthStateViewer() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) return <div>Loading auth state...</div>;

  return (
    <div className="p-4 border rounded glass-card">
      <h3 className="text-lg font-semibold mb-2">Supabase Auth State</h3>
      {session ? (
        <div className="text-sm">
          <p className="text-green-400 font-bold">Authenticated</p>
          <p>User ID: {session.user.id}</p>
          <p>Email: {session.user.email}</p>
          <pre className="text-xs mt-2 opacity-50 overflow-auto max-h-40">
            {JSON.stringify(session.user, null, 2)}
          </pre>
        </div>
      ) : (
        <div className="text-sm text-yellow-500">
          Not Authenticated (No Session Found)
        </div>
      )}
    </div>
  );
}
