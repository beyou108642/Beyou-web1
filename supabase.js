const supabaseUrl = window.__ENV?.SUPABASE_URL || "";
const supabaseAnonKey = window.__ENV?.SUPABASE_ANON_KEY || "";

// Minimal REST client for static deployments without SDK dependency.
async function insertRow(table, payload) {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Supabase environment variables are not configured.");
  }

  const response = await fetch(`${supabaseUrl}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${supabaseAnonKey}`,
      Prefer: "return=minimal"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Supabase insert failed (${response.status}): ${details}`);
  }
}

export async function saveNewsletter(email) {
  await insertRow("newsletter_subscribers", { email });
}

export async function saveContactSubmission({ name, email, message }) {
  await insertRow("contacts", { name, email, message });
}

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email.trim());
}
