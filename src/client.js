import { createClient } from '@supabase/supabase-js';

const URL = 'https://bnfizesaiusbynihvtsx.supabase.co';
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJuZml6ZXNhaXVzYnluaWh2dHN4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU1NjQ4NzUsImV4cCI6MjA3MTE0MDg3NX0.dyoHGsiNdeoAQDGi9ec2vB1rmbSAHep2LwzDxcRUYPw';
const supabase = createClient(URL, API_KEY);
export default supabase;