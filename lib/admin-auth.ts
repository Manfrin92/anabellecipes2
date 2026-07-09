import { getSupabaseClient } from "@/lib/supabase";

export async function isAdminAuthenticated(): Promise<boolean> {
  const { data } = await getSupabaseClient().auth.getSession();
  return Boolean(data.session);
}
