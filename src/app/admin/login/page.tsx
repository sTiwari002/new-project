"use client";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LockKeyhole, Flower2 } from "lucide-react";
import { createClient } from "@/lib/supabase/browser";

export default function AdminLoginPage() {
    const router = useRouter();
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setBusy(true);
        setError("");
        const form = new FormData(event.currentTarget);

        try {
            const client = createClient();
            const { error: signInError } = await client.auth.signInWithPassword({
                email: String(form.get("email")),
                password: String(form.get("password")),
            });
            if (signInError) throw signInError;
            router.replace("/admin");
            router.refresh();
        } catch (reason) {
            setError(reason instanceof Error ? reason.message : "प्रवेश संभव नहीं हुआ।");
        } finally {
            setBusy(false);
        }
    }

    return <section className="admin-login"><div className="login-card card"><Link href="/" className="login-brand"><span className="brand-mark"><Flower2 /></span><b>Bhagwat<span>.live</span></b></Link><span className="eyebrow">प्रबंधक प्रवेश</span><h1>आपका स्वागत है</h1><p>कार्यक्रम, गैलरी, संपर्क एवं वेबसाइट विवरण प्रबंधित करने के लिए प्रवेश करें।</p><form onSubmit={submit}><label><span className="label">ईमेल पता</span><input className="field" type="email" name="email" required autoComplete="username" /></label><label><span className="label">पासवर्ड</span><input className="field" type="password" name="password" required autoComplete="current-password" /></label><button className="btn btn-primary" disabled={busy}><LockKeyhole size={15} />{busy ? "प्रवेश हो रहा है…" : "सुरक्षित प्रवेश करें"}</button>{error && <p className="form-error" role="alert">{error}</p>}</form><small>यह प्रवेश केवल प्रशासन द्वारा सत्यापित खाते के लिए है। सार्वजनिक पंजीकरण उपलब्ध नहीं है।</small><Link className="login-home" href="/">← मुख्य पृष्ठ पर जाएँ</Link></div></section>;
}
