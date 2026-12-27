import type { Metadata } from "next";
import { Mail, MapPin, Phone, MessageCircle, Instagram, Youtube, Facebook } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { getSettings } from "@/lib/data";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "संपर्क करें" };

export default async function ContactPage() {
    const settings = await getSettings();
    const phone = settings.contact_phone || site.contactPhone;
    const whatsapp = settings.whatsapp_number || site.whatsapp;
    const email = settings.contact_email || site.email;
    const address = settings.venue_address || "स्थान की जानकारी अभी नहीं दी गई";
    const mapUrl = settings.maps_url || "";
    const instagram = settings.instagram_url || site.instagram;
    const youtube = settings.youtube_url || site.youtube;
    const facebook = settings.facebook_url || site.facebook;
    return <><section className="page-hero"><div className="container"><span className="eyebrow">श्रद्धा का संवाद</span><h1>संपर्क करें</h1><p>कथा, पंजीकरण, स्थान और सहयोग से संबंधित सभी प्रश्नों के लिए हमसे जुड़ें।</p></div></section><section className="section"><div className="container contact-layout"><div className="contact-info"><span className="eyebrow">आयोजक से बात करें</span><h2 className="section-title">आपका हर प्रश्न महत्वपूर्ण है</h2><p className="section-copy">संपर्क विवरण आयोजक द्वारा सत्यापित और अद्यतन किया जाता है।</p><div className="contact-methods">{phone !== "Contact details to be announced" && <a href={`tel:${phone}`}><span><Phone /></span><div><small>फोन करें</small><b>{phone}</b></div></a>}{whatsapp && <a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer"><span><MessageCircle /></span><div><small>WhatsApp</small><b>संदेश भेजें</b></div></a>}{email && <a href={`mailto:${email}`}><span><Mail /></span><div><small>ईमेल</small><b>{email}</b></div></a>}<div className="contact-method-static"><span><MapPin /></span><div><small>कार्यक्रम स्थान</small><b>{address}</b></div></div></div><div className="contact-social">{instagram && <a href={instagram} aria-label="इंस्टाग्राम"><Instagram /></a>}{youtube && <a href={youtube} aria-label="यूट्यूब"><Youtube /></a>}{facebook && <a href={facebook} aria-label="फेसबुक"><Facebook /></a>}</div><div className="contact-map">{mapUrl.includes("/embed") ? <><iframe src={mapUrl} title="कार्यक्रम स्थान का नक्शा" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><a href={mapUrl} target="_blank" rel="noreferrer">Google Maps में देखें ↗</a></> : <div><MapPin size={28} /><b>{mapUrl ? "कार्यक्रम दिशा" : "स्थान का नक्शा शीघ्र उपलब्ध होगा"}</b><span>{address}</span>{mapUrl && <a href={mapUrl} target="_blank" rel="noreferrer">Google Maps में मार्ग देखें ↗</a>}</div>}</div></div><ContactForm /></div></section></>;
}
