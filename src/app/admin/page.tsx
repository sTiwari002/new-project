import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { requireAdmin } from "@/lib/admin-auth";
import { AdminConsole } from "@/components/admin-console";
export const dynamic = "force-dynamic";
export default async function AdminPage() {
    const access = await requireAdmin();
    if (!access.isAdmin) return <section className="admin-login"><div className="login-card card"><ShieldAlert className="access-icon" /><span className="eyebrow">सीमित प्रबंधक क्षेत्र</span><h1>प्रशासनिक अनुमति आवश्यक</h1><p>इस खाते को प्रबंधक भूमिका नहीं मिली है। परियोजना स्वामी Supabase में अनुमति प्रदान कर सकता है।</p><Link className="btn btn-outline" href="/">मुख्य पृष्ठ पर जाएँ</Link></div></section>;
    const [programResult, galleryResult, settingsResult] = await Promise.all([access.client.from("programs").select("*").order("start_date", { ascending: true }), access.client.from("gallery").select("*").order("created_at", { ascending: false }), access.client.from("site_settings").select("key,value")]);
    const queryError = programResult.error || galleryResult.error || settingsResult.error;
    if (queryError) throw new Error(`Unable to load the admin dashboard: ${queryError.message}`);
    const settings = Object.fromEntries((settingsResult.data || []).map((item) => [item.key, String(item.value ?? "")])) as Record<string, string>;
    return <AdminConsole programs={programResult.data || []} gallery={galleryResult.data || []} settings={settings} email={access.user.email || "Administrator"} />;
}
