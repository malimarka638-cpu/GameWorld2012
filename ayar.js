// Supabase bilgilerini tırnakların içine yapıştır
const SUPABASE_URL = "";
const SUPABASE_ANAHTAR = ""; // publishable (anon) anahtar. secret / service_role YAZMA

const db = SUPABASE_URL && window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANAHTAR) : null;
async function operatorMu() {
  if (!db) return false;
  const { data } = await db.from('operatorler').select('email');
  return !!data && data.length > 0;
}
