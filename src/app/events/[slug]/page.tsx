import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock3, MapPin, Share2 } from "lucide-react";
import { getProgram } from "@/lib/data";
import { QRDownload } from "@/components/qr-download";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; const event = await getProgram(slug); return { title: event?.title || "कार्यक्रम विवरण", description: event?.description || "श्रीमद्भागवत कथा कार्यक्रम" }; }

export default async function EventDetails({ params }: Props) {
    const { slug } = await params;
    const event = await getProgram(slug);
    if (!event) notFound();
    const date = event.start_date ? new Intl.DateTimeFormat("hi-IN", { dateStyle: "long" }).format(new Date(`${event.start_date}T00:00:00`)) : "घोषित किया जाएगा";
    const endDate = event.end_date ? new Intl.DateTimeFormat("hi-IN", { dateStyle: "long" }).format(new Date(`${event.end_date}T00:00:00`)) : "घोषित किया जाएगा";
    const eventUrl = `${site.origin}/events/${event.slug}`;
    return <><section className="event-cover" style={{ backgroundImage: event.image_url ? `linear-gradient(90deg,rgba(23,44,89,.86),rgba(23,44,89,.24)),url('${event.image_url}')` : undefined }}><div className="container event-cover-content"><Link className="back-link" href="/events"><ArrowLeft size={15} /> सभी कार्यक्रम</Link><span className="tag">{event.status === "upcoming" ? "आगामी कथा" : "पूर्व कथा"}</span><h1>{event.title}</h1><p>{event.description || "कथा श्रवण, भजन और दिव्य संगति के लिए आपका स्वागत है।"}</p></div></section><section className="section"><div className="container event-details-grid"><div><span className="eyebrow">कार्यक्रम का विवरण</span><h2 className="section-title">कथा, भजन एवं पावन संगति</h2><p className="section-copy">{event.description || "कार्यक्रम का विस्तृत विवरण आयोजक द्वारा अद्यतन किया जाएगा।"}</p><div className="detail-list"><div><CalendarDays /><span><b>कथा तिथि</b>{date} — {endDate}</span></div><div><Clock3 /><span><b>दैनिक समय</b>{event.daily_timing || "समय घोषित होगा"}</span></div><div><MapPin /><span><b>कार्यक्रम स्थान</b>{event.venue_name || "स्थान घोषित होगा"}<small>{event.address || "पूरा पता घोषित होगा"}</small></span></div>{event.contact_info && <div><Share2 /><span><b>कार्यक्रम संपर्क</b>{event.contact_info}</span></div>}</div><div className="event-cta"><Link className="btn btn-primary" href="/contact">पंजीकरण हेतु संपर्क <ArrowUpRight size={15} /></Link>{event.maps_url && <a className="btn btn-outline" href={event.maps_url} target="_blank" rel="noreferrer">मार्ग देखें <MapPin size={15} /></a>}</div><div className="notice">यात्रा से पूर्व आयोजक से तिथि, समय और स्थान की पुष्टि अवश्य करें।</div></div><aside className="event-side"><div className="event-map">{event.maps_url.includes("/embed") ? <iframe className="event-map-frame" src={event.maps_url} title={`${event.venue_name || event.title} का नक्शा`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /> : <div className="map-pattern"><MapPin size={36} /><span>कार्यक्रम स्थान</span></div>}{event.maps_url && <a className="map-open" href={event.maps_url} target="_blank" rel="noreferrer">Google Maps खोलें <ArrowUpRight size={14} /></a>}</div><div className="share-card"><span className="eyebrow"><Share2 size={13} /> कार्यक्रम साझा करें</span><p>QR स्कैन करके कार्यक्रम विवरण देखें</p><QRDownload value={eventUrl} size={150} label="कार्यक्रम QR डाउनलोड" /></div></aside></div></section></>;
}
