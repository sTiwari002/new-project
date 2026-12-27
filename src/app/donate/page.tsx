import type { Metadata } from "next";
import { DonationPanel } from "@/components/donation-panel";
import { getSettings } from "@/lib/data";
export const metadata: Metadata = { title: "सेवा एवं सहयोग" };

export default async function DonatePage() {
    const settings = await getSettings();
    return <><section className="page-hero donate-hero"><div className="container"><span className="eyebrow">श्रीमद्भागवत कथा सेवा एवं सहयोग</span><h1>सेवा एवं सहयोग</h1><p>आपका छोटा सा सहयोग धार्मिक एवं आध्यात्मिक आयोजनों को सफल बनाने में महत्वपूर्ण भूमिका निभाता है।</p></div></section><section className="section"><div className="container"><DonationPanel upiId={settings.upi_id || undefined} payeeName={settings.upi_payee_name || undefined} /><div className="donation-thanks"><span>🙏</span><p>आपकी श्रद्धा और सहयोग के लिए हृदय से धन्यवाद।</p><small>आपकी सेवा सबके लिए एक सुंदर अनुभव बनती है।</small></div></div></section></>;
}
