"use client";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import { Send } from "lucide-react";
export function ContactForm() {
    const [status, setStatus] = useState("");
    const [hasError, setHasError] = useState(false);
    const [busy, setBusy] = useState(false);

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const target = event.currentTarget;
        const form = new FormData(target);
        setStatus("");
        setHasError(false);
        setBusy(true);

        try {
            const client = createClient();
            const { error } = await client.from("contact_messages").insert({
                name: String(form.get("name")),
                email: String(form.get("email")),
                phone: String(form.get("phone") || ""),
                message: String(form.get("message")),
            });
            if (error) throw error;
            target.reset();
            setStatus("आपका संदेश दर्ज हो गया है। आयोजक आपके दिए हुए विवरण से संपर्क करेंगे।");
        } catch (error) {
            setHasError(true);
            setStatus(error instanceof Error ? error.message : "संदेश भेजा नहीं जा सका। कृपया पुनः प्रयास करें।");
        } finally {
            setBusy(false);
        }
    }

    return <form className="contact-form card" onSubmit={submit}><span className="eyebrow">अपना संदेश भेजें</span><h2>हम आपसे संवाद चाहते हैं</h2><p>कथा, पंजीकरण या सेवा संबंधी प्रश्न यहाँ लिखें।</p><div className="contact-fields"><label><span className="label">आपका नाम</span><input className="field" name="name" required maxLength={100} /></label><label><span className="label">ईमेल पता</span><input className="field" name="email" type="email" required maxLength={200} /></label><label className="contact-full"><span className="label">मोबाइल नंबर <span className="optional">(वैकल्पिक)</span></span><input className="field" name="phone" type="tel" maxLength={30} /></label><label className="contact-full"><span className="label">आपका संदेश</span><textarea className="field" name="message" required rows={5} maxLength={4000} /></label></div><button className="btn btn-primary" disabled={busy}>{busy ? "भेजा जा रहा है…" : "संदेश भेजें"} <Send size={15} /></button>{status && <p className={hasError ? "form-error" : "form-success"} role={hasError ? "alert" : "status"}>{status}</p>}</form>;
}
