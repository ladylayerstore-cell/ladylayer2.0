// Utility function to test Supabase connection
// Can be called manually from browser console: testSupabaseConnection()
import { supabase } from '../lib/supabase';

export async function testSupabaseConnection(): Promise<boolean> {
  try {
    // Test 1: Check if Supabase client is initialized
    if (!supabase) {
      return false;
    }

    // Test 2: Try to get current session (tests auth connection)
    const { error: sessionError } = await supabase.auth.getSession();
    
    if (sessionError) {
      return false;
    }

    // Test 3: Try to query products table (tests database connection)
    const { error } = await supabase
      .from('products')
      .select('count')
      .limit(1);

    if (error) {
      return false;
    }

    return true;
  } catch (error: any) {
    return false;
  }
}

