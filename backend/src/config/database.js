const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
let supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Check if service key is a placeholder or empty - use anon key instead
if (!supabaseServiceKey || supabaseServiceKey.includes('your_') || supabaseServiceKey.includes('here_')) {
  console.log('⚠️  Service role key not configured, using anon key for backend operations');
  supabaseServiceKey = supabaseAnonKey;
}

// Client for public operations (uses anon key)
const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Admin client for backend operations (uses service role key - bypasses RLS, falls back to anon key)
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

// Test connection
const testConnection = async () => {
  try {
    const { data, error } = await supabase.from('profiles').select('count', { count: 'exact', head: true });
    if (error) throw error;
    console.log('✅ Connected to Supabase successfully');
  } catch (err) {
    console.error('❌ Supabase connection error:', err.message);
    console.log('⚠️  Make sure you have set up your tables in Supabase first');
  }
};

testConnection();

module.exports = { supabase, supabaseAdmin };