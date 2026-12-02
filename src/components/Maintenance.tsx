import { useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Construction } from "lucide-react";
import { toast } from "sonner";
import logo from "@/assets/union-logo.png.asset.json";

type Settings = { maintenance: boolean; maintenance_message: string };

async function loadSettings(): Promise<Settings | null> {
  const { data } = await supabase.from("app_settings").select("maintenance, maintenance_message").eq("id", 1).maybeSingle();
  return data;
}

/** Shows an "under construction" screen to everyone except admins/editors while maintenance is on. */
export function MaintenanceGate({ children }: { children: ReactNode }) {
  const [state, setState] = useState<"checking" | "open" | { message: string }>("checking");
  useEffect(() => {
    (async () => {
      const s = await loadSettings();
      if (!s?.maintenance) return setState("open");
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        const { data: staff } = await supabase.rpc("can_edit_content", { _user_id: data.user.id });
        if (staff) return setState("open");
      }
      setState({ message: s.maintenance_message });
    })();
  }, []);
  if (state === "checking") return null;
  if (state === "open") return <>{children}</>;
  return (
    <div className="grid min-h-screen place-items-center px-6 text-center">
      <div className="max-w-sm">
        <img src={logo.url} alt="شعار الاتحاد" className="mx-auto size-20 object-contain" />
        <Construction className="mx-auto mt-6 size-10 text-accent" />
        <h1 className="mt-3 font-display text-2xl font-bold">التطبيق قيد الإنشاء</h1>
        <p className="mt-3 whitespace-pre-line text-muted-foreground">{state.message}</p>
        <Button variant="outline" className="mt-6" onClick={async () => { await supabase.auth.signOut(); window.location.href = "/"; }}>تسجيل الخروج</Button>
      </div>
    </div>
  );
}

export function MaintenanceManager() {
  const [s, setS] = useState<Settings | null>(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => { loadSettings().then(setS); }, []);
  if (!s) return null;
  async function save(next: Settings) {
    setSaving(true);
    const { data, error } = await supabase.from("app_settings").update({ ...next, updated_at: new Date().toISOString() }).eq("id", 1).select("maintenance, maintenance_message").maybeSingle();
    setSaving(false);
    if (error || !data) { toast.error("تعذر الحفظ"); return; }
    setS(data);
    toast.success(data.maintenance ? "تم تفعيل وضع الإنشاء" : "التطبيق متاح للجميع");
  }
  return (
    <section className="max-w-xl space-y-5">
      <h2 className="font-display text-xl font-bold">وضع الإنشاء / الصيانة</h2>
      <div className="flex items-center justify-between gap-4 rounded-2xl border bg-card p-4">
        <div>
          <p className="font-bold">إغلاق التطبيق مؤقتاً</p>
          <p className="text-sm text-muted-foreground">الطلاب والمتاجر سيرون صفحة "قيد الإنشاء". المدراء والمحررون يبقون قادرين على الدخول.</p>
        </div>
        <Switch checked={s.maintenance} disabled={saving} onCheckedChange={(v) => save({ ...s, maintenance: v })} aria-label="وضع الإنشاء" />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-bold" htmlFor="mm">الرسالة المعروضة</label>
        <Textarea id="mm" value={s.maintenance_message} onChange={(e) => setS({ ...s, maintenance_message: e.target.value })} rows={3} />
        <Button disabled={saving} onClick={() => save(s)}>حفظ الرسالة</Button>
      </div>
    </section>
  );
}
