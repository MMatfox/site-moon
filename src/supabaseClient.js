import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

const isConfigured = supabaseUrl && supabaseAnonKey;

// Real Supabase client or simulated local storage client
export const supabase = isConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : {
      // Mock Client for Offline / LocalStorage mode
      auth: {
        getUser: async () => {
          const userStr = localStorage.getItem('hue_craft_user');
          if (userStr) {
            return { data: { user: JSON.parse(userStr) }, error: null };
          }
          return { data: { user: null }, error: null };
        },
        signInWithOAuth: async ({ provider }) => {
          console.log(`Mocking sign in with OAuth provider: ${provider}`);
          // Simulate successful authentication
          const mockUser = {
            id: 'mock-uuid-1234-5678',
            email: 'artisan.explorer@example.com',
            user_metadata: {
              username: 'Hué_Explorer',
              avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100'
            }
          };
          localStorage.setItem('hue_craft_user', JSON.stringify(mockUser));
          window.location.reload();
          return { data: {}, error: null };
        },
        signOut: async () => {
          localStorage.removeItem('hue_craft_user');
          window.location.reload();
          return { error: null };
        }
      },
      from: (table) => {
        // Simple mock query engine on top of localStorage
        const getLocalStorageData = () => {
          const data = localStorage.getItem(`mock_db_${table}`);
          return data ? JSON.parse(data) : [];
        };

        const saveLocalStorageData = (data) => {
          localStorage.setItem(`mock_db_${table}`, JSON.stringify(data));
        };

        return {
          select: () => ({
            order: (col, { ascending = true } = {}) => ({
              then: (onfulfilled) => {
                let data = getLocalStorageData();
                data.sort((a, b) => {
                  if (a[col] < b[col]) return ascending ? -1 : 1;
                  if (a[col] > b[col]) return ascending ? 1 : -1;
                  return 0;
                });
                onfulfilled({ data, error: null });
                return Promise.resolve({ data, error: null });
              }
            }),
            then: (onfulfilled) => {
              const data = getLocalStorageData();
              onfulfilled({ data, error: null });
              return Promise.resolve({ data, error: null });
            }
          }),
          insert: (records) => ({
            select: () => ({
              then: (onfulfilled) => {
                const currentData = getLocalStorageData();
                const newRecords = Array.isArray(records) 
                  ? records.map(r => ({ id: Math.random().toString(36).substr(2, 9), created_at: new Date().toISOString(), ...r }))
                  : [{ id: Math.random().toString(36).substr(2, 9), created_at: new Date().toISOString(), ...records }];
                
                const updated = [...currentData, ...newRecords];
                saveLocalStorageData(updated);
                onfulfilled({ data: newRecords, error: null });
                return Promise.resolve({ data: newRecords, error: null });
              }
            }),
            then: (onfulfilled) => {
              const currentData = getLocalStorageData();
              const newRecords = Array.isArray(records) 
                ? records.map(r => ({ id: Math.random().toString(36).substr(2, 9), created_at: new Date().toISOString(), ...r }))
                : [{ id: Math.random().toString(36).substr(2, 9), created_at: new Date().toISOString(), ...records }];
              
              const updated = [...currentData, ...newRecords];
              saveLocalStorageData(updated);
              onfulfilled({ data: newRecords, error: null });
              return Promise.resolve({ data: newRecords, error: null });
            }
          }),
          update: (updateData) => ({
            match: (matchObj) => ({
              then: (onfulfilled) => {
                let currentData = getLocalStorageData();
                currentData = currentData.map(item => {
                  const match = Object.keys(matchObj).every(k => item[k] === matchObj[k]);
                  return match ? { ...item, ...updateData } : item;
                });
                saveLocalStorageData(currentData);
                onfulfilled({ data: currentData, error: null });
                return Promise.resolve({ data: currentData, error: null });
              }
            })
          })
        };
      }
    };

export const isSupabaseOffline = !isConfigured;

if (isSupabaseOffline) {
  console.warn("Supabase keys are not set. Hue Craft VR is running in Offline/LocalStorage Mode.");
}
