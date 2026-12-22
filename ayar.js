// Supabase bilgilerini tırnakların içine yapıştır
const SUPABASE_URL = "";
const SUPABASE_ANAHTAR = ""; // publishable (anon) anahtar. secret / service_role YAZMA

const db = SUPABASE_URL && window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANAHTAR) : null;

// Giriş yapan kişinin profili (takma ad, operatör mü). Giriş yoksa ya da ad seçilmediyse null.
async function profilim() {
  if (!db) return null;
  const { data: { session } } = await db.auth.getSession();
  if (!session) return null;
  const { data } = await db.from('profiller').select('takma_ad,operator').eq('id', session.user.id).maybeSingle();
  return data;
}
