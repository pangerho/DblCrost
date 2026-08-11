import { createClient } from '@supabase/supabase-js';

// ---------------------------------------------------------------------------
// 1. Go to https://supabase.com and create a free account + new project.
// 2. In your project, go to Settings (gear icon) -> API.
// 3. Copy "Project URL" and paste it below as SUPABASE_URL.
// 4. Copy the "anon public" key and paste it below as SUPABASE_ANON_KEY.
// (Full step-by-step instructions, including the one-time database setup,
// are in README.md at the root of this project.)
// ---------------------------------------------------------------------------
const SUPABASE_URL = 'https://yvzoeatjikanhpwquovx.supabase.co;'
const SUPABASE_ANON_KEY = 'https://yvzoeatjikanhpwquovx.supabase.co/rest/v1/;'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
