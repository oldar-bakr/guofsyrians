import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { isMembershipActive } from "@/lib/membership";

export type ScannedStudent = {
  userId: string;
  name: string;
  university: string;
  faculty: string;
  city: string;
  memberCode: string;
  active: boolean;
  expires: string | null;
  avatarUrl: string | null;
  usesHere: number;
};

async function myApprovedBusiness(supabase: any, userId: string) {
  const { data } = await supabase.from("businesses").select("id, status, active").eq("owner_id", userId).maybeSingle();
  if (!data || data.status !== "approved" || !data.active) throw new Error("متجرك غير مفعّل بعد");
  return data.id as string;
}

async function findStudent(admin: any, code: string) {
  const clean = code.trim().toUpperCase();
  // Exact match only (no wildcards); the code comes from the student's own QR card.
  if (!/^[A-Z0-9-]{4,40}$/.test(clean)) throw new Error("رمز الطالب غير صالح");
  const { data: p } = await admin.from("profiles").select("id, full_name, university, faculty, city, member_code, membership_active, membership_expires, avatar_url").eq("member_code", clean).maybeSingle();
  if (!p) throw new Error("لم يتم العثور على طالب بهذا الرمز");
  const { data: u } = await admin.auth.admin.getUserById(p.id);
  const banned = !!u?.user && !!(u.user as any).banned_until && new Date((u.user as any).banned_until) > new Date();
  return { p, active: isMembershipActive(p, banned) };
}

export const lookupStudent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { code: string }) => ({ code: String(d.code ?? "").slice(0, 40) }))
  .handler(async ({ data, context }): Promise<ScannedStudent> => {
    const businessId = await myApprovedBusiness(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { p, active } = await findStudent(supabaseAdmin, data.code);
    let avatarUrl: string | null = null;
    if (typeof p.avatar_url === "string" && p.avatar_url.startsWith(`${p.id}/`) && !p.avatar_url.includes("..")) {
      const { data: s } = await supabaseAdmin.storage.from("avatars").createSignedUrl(p.avatar_url, 600);
      avatarUrl = s?.signedUrl ?? null;
    }
    const { count } = await supabaseAdmin.from("deal_redemptions").select("id", { count: "exact", head: true }).eq("business_id", businessId).eq("user_id", p.id);
    return {
      userId: p.id, name: p.full_name, university: p.university, faculty: p.faculty, city: p.city,
      memberCode: p.member_code, active, expires: p.membership_expires, avatarUrl, usesHere: count ?? 0,
    };
  });

export const confirmDiscount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { code: string; dealId: string }) => {
    const dealId = String(d?.dealId ?? "");
    if (!/^[0-9a-f-]{36}$/i.test(dealId)) throw new Error("bad deal");
    return { code: String(d?.code ?? "").slice(0, 40), dealId };
  })
  .handler(async ({ data, context }) => {
    const businessId = await myApprovedBusiness(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: deal } = await supabaseAdmin.from("deals").select("id, business_id, active, staff_active, status").eq("id", data.dealId).maybeSingle();
    if (!deal || deal.business_id !== businessId) throw new Error("هذا العرض لا يخص متجرك");
    if (!deal.active || !deal.staff_active || deal.status !== "approved") throw new Error("هذا العرض متوقف");
    const { p, active } = await findStudent(supabaseAdmin, data.code);
    if (!active) throw new Error("عضوية الطالب غير فعّالة");
    const { error } = await supabaseAdmin.from("deal_redemptions").insert({ user_id: p.id, deal_id: deal.id, business_id: businessId });
    if (error) throw new Error("تعذّر تسجيل التخفيض");
    return { ok: true };
  });

export type RedemptionRow = { id: string; createdAt: string; student: string; memberCode: string; university: string; discount: string };

export const myRedemptions = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<RedemptionRow[]> => {
    const businessId = await myApprovedBusiness(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: rows } = await supabaseAdmin.from("deal_redemptions").select("id, created_at, user_id, deal_id").eq("business_id", businessId).order("created_at", { ascending: false }).limit(500);
    const ids = [...new Set((rows ?? []).map((r) => r.user_id))];
    const dealIds = [...new Set((rows ?? []).map((r) => r.deal_id))];
    const { data: ps } = ids.length ? await supabaseAdmin.from("profiles").select("id, full_name, member_code, university").in("id", ids) : { data: [] as any[] };
    const { data: ds } = dealIds.length ? await supabaseAdmin.from("deals").select("id, discount").in("id", dealIds) : { data: [] as any[] };
    return (rows ?? []).map((r) => {
      const p = (ps ?? []).find((x: any) => x.id === r.user_id);
      const d = (ds ?? []).find((x: any) => x.id === r.deal_id);
      return { id: r.id, createdAt: r.created_at, student: p?.full_name ?? "—", memberCode: p?.member_code ?? "", university: p?.university ?? "", discount: d?.discount ?? "" };
    });
  });

// Signed link for an approved store's logo. Storage reads are limited to the
// owner and staff, so other users get logos only through this check.
export const getApprovedLogoUrl = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { path: string }) => {
    if (typeof d?.path !== "string" || d.path.length > 300 || d.path.includes("..")) throw new Error("bad path");
    return d;
  })
  .handler(async ({ data, context }) => {
    const { data: b } = await context.supabase
      .from("businesses").select("id, owner_id").eq("logo_url", data.path).eq("status", "approved").eq("active", true).maybeSingle();
    // Only sign files inside the store owner's own folder, so a logo_url pointing elsewhere is refused.
    if (!b || !data.path.startsWith(`${b.owner_id}/`)) return { url: null as string | null };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: s } = await supabaseAdmin.storage.from("business-logos").createSignedUrl(data.path, 600);
    return { url: s?.signedUrl ?? null };
  });
