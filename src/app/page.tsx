import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Flower2, HeartHandshake, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { ProgramCard } from "@/components/program-card";
import { QRDownload } from "@/components/qr-download";
import { getPrograms, getSettings } from "@/lib/data";
import { site } from "@/lib/site";

export default async function HomePage() {
    const [allPrograms, settings] = await Promise.all([getPrograms(), getSettings()]);
    const programs = allPrograms.filter((item) => item.status === "upcoming").slice(0, 3);
    return <>
        <section className="hero">
            <div className="hero-image" style={settings.hero_image_url ? { backgroundImage: `url('${settings.hero_image_url}')` } : undefined} /><div className="hero-overlay" />
            <div className="container hero-content"><div className="hero-copy fade-up">
                <span className="hero-kicker"><span /> पावन अवसर • दिव्य अनुभव</span>
                <h1 className="hindi">श्रीमद्भागवत कथा <em>रसामृतमयी एवं भक्तिमय कथा</em></h1>
                <p>श्रीकृष्ण की दिव्य लीलाओं एवं श्रीमद्भागवत के अमृतमय संदेश से जुड़ने का पावन अवसर।</p>
                <div className="hero-actions"><Link className="btn btn-primary" href="/events">कथा कार्यक्रम देखें <ArrowRight size={16} /></Link><Link className="btn btn-light" href="/donate">सेवा एवं सहयोग करें <HeartHandshake size={16} /></Link></div>
                <div className="hero-note"><span className="hero-note-icon"><Flower2 size={18} /></span><span>भक्ति • भजन • कथा • प्रसाद</span></div>
            </div><div className="hero-side float">श्रवणं परमं पुण्यम्</div></div>
            <a className="hero-scroll" href="#welcome"><span>नीचे देखें</span> <ArrowRight size={13} /></a>
        </section>

        <section className="welcome section" id="welcome"><div className="container welcome-grid"><div className="welcome-art"><div className="welcome-art-ring"><div className="welcome-art-inner"><span>ॐ</span><small>श्रीमद्भागवत महापुराण</small></div></div><div className="welcome-stamp">दिव्य<br />ज्ञान<br />कथा</div></div><div className="welcome-text"><SectionHeading eyebrow="श्रीकृष्ण की अमृतमयी लीला" title="श्रीमद्भागवत कथा का दिव्य महत्व" /><p className="section-copy">श्रीमद्भागवत महापुराण भक्ति, प्रेम और जीवन के सत्य का दिव्य संदेश है। कथा श्रवण हमें श्रीकृष्ण की लीला से जोड़कर मन में शांति, श्रद्धा और आत्मिक उल्लास भरता है।</p><div className="welcome-verse">“कृष्णं वन्दे जगद्गुरुम्”<small>विश्वगुरु श्रीकृष्ण को नमन</small></div><Link className="text-link" href="/about">कथा परिचय पढ़ें <ArrowUpRight size={15} /></Link></div></div></section>

        <section className="upcoming section"><div className="container"><div className="section-row"><SectionHeading eyebrow="संगति में श्रद्धा" title="आगामी श्रीमद्भागवत कथा" copy="आगामी कथा, भजन एवं दिव्य आयोजनों में सपरिवार पधारकर अपना पुण्य लाभ उठाएँ।" /><Link className="text-link desktop-link" href="/events">सभी कार्यक्रम <ArrowUpRight size={15} /></Link></div>{programs.length ? <div className="grid-3">{programs.map((program) => <ProgramCard key={program.id} program={program} />)}</div> : <div className="program-empty"><div className="program-empty-icon"><CalendarDays size={23} /></div><div><h3>नया कथा कार्यक्रम शीघ्र घोषित किया जाएगा</h3><p>पुष्ट तिथि, स्थान और समय के साथ यह जानकारी यहाँ प्रकाशित होगी।</p></div><Link className="btn btn-outline" href="/contact">संपर्क करें <ArrowRight size={15} /></Link></div>}</div></section>

        <section className="invitation"><div className="container invitation-content"><span className="eyebrow">हर प्रकार की कथा सेवा में सहभागी बनें</span><h2>भक्ति बाँटने से बढ़ती है।</h2><p>आपका सहयोग कथा आयोजन, भजन संध्या, पूजन और प्रसाद वितरण के पावन कार्यों को सफल बनाने में सहायक बनता है।</p><div><Link className="btn btn-primary" href="/donate"><HeartHandshake size={17} /> सेवा एवं सहयोग करें</Link><span className="invitation-secure"><Sparkles size={14} /> सुरक्षित UPI भुगतान प्रक्रिया</span></div></div></section>

        <section className="site-qr-strip"><div className="container site-qr-inner"><div><span className="eyebrow">इस पावन पथ को साझा करें</span><h2>Bhagwat.live अपने प्रियजनों तक पहुँचाएँ</h2><p>QR स्कैन करें अथवा वेबसाइट QR डाउनलोड करें।</p></div><QRDownload value={site.origin} label="वेबसाइट QR डाउनलोड" size={120} /></div></section>

        <section className="final-cta section"><div className="container final-cta-inner"><div><span className="eyebrow">हम आपसे संवाद चाहते हैं</span><h2 className="section-title">आगामी कथा में आपका स्वागत है।</h2><p className="section-copy">कथा, पंजीकरण, स्थान या सहयोग से संबंधित जानकारी प्राप्त करें।</p></div><Link className="btn btn-primary" href="/contact">संपर्क करें <ArrowUpRight size={16} /></Link></div></section>
    </>;
}
