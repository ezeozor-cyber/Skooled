// SUPABASE_REALTIME: Replace this stub with real Supabase channel subscriptions.
// Example:
//   const channel = supabase.channel(`${table}:${filter}`)
//     .on('postgres_changes', { event: '*', schema: 'public', table }, handler)
//     .subscribe();
//   return () => { supabase.removeChannel(channel); };

export const useRealtime = (
  _table: string,
  _filter: string | null,
  _onInsert?: (payload: unknown) => void,
  _onUpdate?: (payload: unknown) => void,
  _onDelete?: (payload: unknown) => void,
) => {
  // No-op in mock/dev mode. Wire up Supabase Realtime here for production.
};
