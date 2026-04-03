// The Ultimate Fake Database (Now with fake authentication!)
export const supabase = {
  from: () => ({
    insert: () => Promise.resolve({ data: null, error: null }),
    select: () => Promise.resolve({ data: [], error: null }),
    update: () => Promise.resolve({ data: null, error: null }),
    delete: () => Promise.resolve({ data: null, error: null }),
  }),
  auth: {
    // Tell the app we don't have an active session, but don't crash
    getSession: () => Promise.resolve({ data: { session: null }, error: null }),
    // Fake the listener that checks for logins
    onAuthStateChange: () => ({ 
      data: { subscription: { unsubscribe: () => {} } } 
    }),
    signOut: () => Promise.resolve({ error: null })
  }
} as any;