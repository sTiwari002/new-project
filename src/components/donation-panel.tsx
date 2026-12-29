"use client";
import { useMemo, useState } from "react";
import { Check, Copy, ExternalLink, HeartHandshake, ShieldCheck } from "lucide-react";
import { QRDownload } from "@/components/qr-download";
import { site } from "@/lib/site";
const amounts = [51, 101, 501, 1100];

export function DonationPanel({ upiId = site.upiId, payeeName = site.payeeName }: { upiId?: string; payeeName?: string }) {
    const [amount, setAmount] = useState<number | "other">(501);
    const [custom, setCustom] = useState("");
    const [donor, setDonor] = useState("");
    const [purpose, setPurpose] = useState("भगवत कथा सेवा");
    const [copied, setCopied] = useState(false);
    const [copyError, setCopyError] = useState("");
    const [launched, setLaunched] = useState(false);
    const value = amount === "other" ? Number(custom) : amount;
    const validUpi = /^[\w.-]+@[\w.-]+$/.test(upiId);
    const uri = useMemo(() => {
        if (!validUpi || !Number.isFinite(value) || value < 1) return "";
        const note = donor.trim() ? `${purpose} - ${donor.trim()}` : purpose;
        const params = new URLSearchParams({ pa: upiId, pn: payeeName, am: String(value), cu: "INR", tn: note });
        return `upi://pay?${params.toString()}`;
    }, [validUpi, value, purpose, donor, upiId, payeeName]);
    async function copyUpi() {
        if (!validUpi) return;
        setCopyError("");
        try {
            await navigator.clipboard.writeText(upiId);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            setCopied(false);
            setCopyError("कॉपी नहीं हो पाया। कृपया UPI ID लिख लें।");
        }
    }
    function pay() { if (!uri) return; setLaunched(true); window.location.href = uri; }
    return <div className="donation-layout"><section className="donation-form card"><div className="donation-form-head"><span className="donation-icon"><HeartHandshake /></span><div><span className="eyebrow">श्रद्धा से समर्पित</span><h2>अपनी सेवा चुनें</h2></div></div><label className="label">दान राशि चुनें</label><div className="amount-options">{amounts.map((item) => <button type="button" className={amount === item ? "amount-option selected" : "amount-option"} onClick={() => setAmount(item)} key={item}>₹{item.toLocaleString("hi-IN")}</button>)}<button type="button" className={amount === "other" ? "amount-option selected" : "amount-option"} onClick={() => setAmount("other")}>अन्य राशि</button></div>{amount === "other" && <label className="donation-field"><span className="label">राशि (₹)</span><input className="field" type="number" min="1" step="any" value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="कोई भी राशि दर्ज करें" /></label>}<label className="donation-field"><span className="label">आपका नाम <span className="optional">(वैकल्पिक)</span></span><input className="field" value={donor} onChange={(e) => setDonor(e.target.value)} maxLength={80} placeholder="नाम लिखें" /></label><label className="donation-field"><span className="label">दान का उद्देश्य</span><select className="field" value={purpose} onChange={(e) => setPurpose(e.target.value)}><option>भगवत कथा सेवा</option><option>भजन एवं धार्मिक आयोजन</option><option>प्रसाद एवं सामुदायिक सेवा</option><option>सामान्य सहयोग</option></select></label><div className="notice">भुगतान आपके चुने हुए UPI ऐप में पूरा होगा। Bhagwat.live इस पृष्ठ पर भुगतान की पुष्टि नहीं करता। कृपया UPI ऐप में सफल लेनदेन की पुष्टि रखें।</div><button type="button" disabled={!uri} onClick={pay} className="btn btn-primary donate-pay">अभी दान करें <ExternalLink size={16} /></button>{launched && <p className="payment-note">UPI ऐप खोलने का अनुरोध किया गया। वेबसाइट भुगतान की सफलता की पुष्टि नहीं करती।</p>}</section><aside className="donation-side"><div className="donation-qr-card"><span className="eyebrow">QR स्कैन एवं भुगतान</span><h3>UPI द्वारा सीधे सहयोग दें</h3><p>किसी UPI ऐप से QR स्कैन करें, लाभार्थी और राशि जाँचें, फिर अपने ऐप में भुगतान अधिकृत करें।</p>{uri ? <QRDownload value={uri} label="भुगतान QR डाउनलोड" size={190} /> : <div className="qr-empty qr-setup">सत्यापित UPI ID दर्ज होने पर दान QR उपलब्ध होगा।</div>}<div className="upi-display"><span>UPI ID</span><b>{validUpi ? upiId : "अभी दर्ज नहीं"}</b>{validUpi && <button type="button" onClick={copyUpi} aria-label="UPI ID कॉपी करें">{copied ? <Check size={16} /> : <Copy size={16} />}</button>}</div>{copyError && <p className="payment-note" role="status">{copyError}</p>}{!validUpi && <p className="setup-note">प्रबंधक: सत्यापित UPI ID केवल प्रशासन सेटिंग में दर्ज करें।</p>}</div><div className="payment-trust"><ShieldCheck size={18} /><span><b>सुरक्षित भुगतान</b><small>UPI PIN या OTP किसी से साझा न करें। भुगतान की पुष्टि केवल बैंक/UPI ऐप में करें।</small></span></div></aside></div>;
}
