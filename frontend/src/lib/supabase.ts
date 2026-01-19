import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Read environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Validation function
function validateSupabaseConfig(): void {
  if (!supabaseUrl || (typeof supabaseUrl === 'string' && supabaseUrl.trim() === '')) {
    throw new Error(
      'VITE_SUPABASE_URL is not configured. Please set it in your .env file. ' +
      'See .env.example for details.'
    );
  }

  if (!supabaseAnonKey || (typeof supabaseAnonKey === 'string' && supabaseAnonKey.trim() === '')) {
    throw new Error(
      'VITE_SUPABASE_ANON_KEY is not configured. Please set it in your .env file. ' +
      'See .env.example for details.'
    );
  }

  // Basic URL validation
  if (typeof supabaseUrl === 'string') {
    try {
      new URL(supabaseUrl);
    } catch {
      throw new Error(
        'VITE_SUPABASE_URL is not a valid URL. Please check your .env file.'
      );
    }
  }
}

// Validate configuration
let supabase: SupabaseClient;

try {
  validateSupabaseConfig();
  supabase = createClient(supabaseUrl as string, supabaseAnonKey as string);
} catch (error) {
  const errorMessage = error instanceof Error ? error.message : String(error);
  
  // In development, show helpful error message
  if (import.meta.env.DEV) {
    console.error('❌ Supabase Configuration Error:', errorMessage);
    console.error('\n📝 Please create a .env file with the following variables:');
    console.error('   VITE_SUPABASE_URL=your-project-url');
    console.error('   VITE_SUPABASE_ANON_KEY=your-anon-key');
    console.error('\n📖 See .env.example for more details.\n');
  } else {
    // In production, log a clear error (visible in browser console)
    console.error('❌ Supabase Configuration Error (Production):', errorMessage);
    console.error('📝 Make sure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set in Netlify environment variables.');
    console.error('💡 Go to: Netlify Dashboard > Site Settings > Environment Variables');
    console.error('🔄 After setting variables, trigger a new deployment to rebuild the site.');
  }
  
  // Create a mock client that will fail gracefully
  // This prevents the app from crashing immediately, but API calls will fail
  // with clear error messages indicating configuration is missing
  supabase = createClient(
    supabaseUrl || 'https://placeholder.supabase.co',
    supabaseAnonKey || 'placeholder-key'
  ) as SupabaseClient;
}

export { supabase };
export type { SupabaseClient };
