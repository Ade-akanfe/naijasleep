import type { User } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "@/utils/supabase/server";
import { createSupabaseServiceRoleClient } from "@/utils/supabase/service-role";

type PaymentProfile = {
  id: string;
  email: string;
};

type PaymentContext =
  | {
      ok: true;
      authUser: User;
      profile: PaymentProfile;
      supabase: ReturnType<typeof createSupabaseServiceRoleClient>;
    }
  | {
      ok: false;
      status: number;
      error: string;
    };

async function findProfile(
  supabase: ReturnType<typeof createSupabaseServiceRoleClient>,
  userId: string | null,
  email: string | null,
  emailFirst = false,
) {
  const findByEmail = async () => {
    if (!email) return { data: null, error: null };
    const pattern = email.trim().toLowerCase().replace(/[\\%_]/g, "\\$&");
    return supabase
      .from("profiles")
      .select("id, email")
      .ilike("email", pattern)
      .maybeSingle();
  };

  const findById = async () => {
    if (!userId) return { data: null, error: null };
    return supabase
      .from("profiles")
      .select("id, email")
      .eq("id", userId)
      .maybeSingle();
  };

  const first = emailFirst ? await findByEmail() : await findById();
  if (first.data) return { profile: first.data, error: null };

  const second = emailFirst ? await findById() : await findByEmail();
  if (second.data) return { profile: second.data, error: null };

  return {
    profile: null,
    error: second.error?.message || first.error?.message || null,
  };
}

export async function getPaymentContext(): Promise<PaymentContext> {
  const sessionClient = await createSupabaseServerClient();
  const {
    data: { user },
    error: authError,
  } = await sessionClient.auth.getUser();

  if (authError || !user?.email) {
    return { ok: false, status: 401, error: "Authentication required" };
  }

  const supabase = createSupabaseServiceRoleClient();
  const lookup = await findProfile(supabase, user.id, user.email);
  if (!lookup.profile) {
    return {
      ok: false,
      status: lookup.error ? 500 : 404,
      error: lookup.error || "Profile not found",
    };
  }

  return {
    ok: true,
    authUser: user,
    profile: {
      id: lookup.profile.id,
      email: lookup.profile.email || user.email,
    },
    supabase,
  };
}

export async function getAdminPaymentContext(): Promise<PaymentContext> {
  const context = await getPaymentContext();
  if (!context.ok) return context;

  const { data: profile, error } = await context.supabase
    .from("profiles")
    .select("admin")
    .eq("id", context.profile.id)
    .maybeSingle();

  if (error) {
    console.error("Failed to verify admin profile:", error);
    return { ok: false, status: 500, error: "Could not verify admin access" };
  }

  if (!profile?.admin) {
    return { ok: false, status: 403, error: "Admin access required" };
  }

  return context;
}

export async function resolveWebhookProfile(
  userId: string | null,
  email: string | null,
) {
  const supabase = createSupabaseServiceRoleClient();
  const lookup = await findProfile(supabase, userId, email, true);

  return {
    supabase,
    profile: lookup.profile,
    error: lookup.error,
  };
}
