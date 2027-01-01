import { createClient } from '@supabase/supabase-js';
const url = import.meta.env.VITE_SUPABASE_URL;
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase = url && anon ? createClient(url, anon) : null;
export async function recordProgressEvent(kind, delta) {
  if (!supabase) return { offline: true };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { offline: true };
  return supabase.from('progress_events').insert({ id: crypto.randomUUID(), user_id: user.id, kind, delta });
}
