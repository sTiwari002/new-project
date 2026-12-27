"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Flower2, Instagram, Youtube, Facebook, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";

export function Footer({ siteName = site.name, contactPhone = site.contactPhone, instagram = site.instagram, youtube = site.youtube, facebook = site.facebook }: { siteName?: string; contactPhone?: string; instagram?: string; youtube?: string; facebook?: string }) {
    const pathname = usePathname();
    if (pathname.startsWith("/admin")) return null;
    return <footer className="footer"><div className="container footer-main"><div className="footer-about"><Link href="/" className="brand footer-brand"><span className="brand-mark"><Flower2 size={21} /></span><span><b>{siteName}</b><small>श्रीमद्भागवत कथा</small></span></Link><p>भक्ति, ज्ञान और आत्मीयता की यात्रा में आपका स्वागत है। आइए श्रीमद्भागवत के दिव्य संदेश को अनुभव करें।</p><div className="socials">{instagram && <a aria-label="इंस्टाग्राम" href={instagram}><Instagram size={17} /></a>}{youtube && <a aria-label="यूट्यूब" href={youtube}><Youtube size={17} /></a>}{facebook && <a aria-label="फेसबुक" href={facebook}><Facebook size={17} /></a>}</div></div><div><h4>महत्वपूर्ण कड़ी</h4><Link href="/about">कथा परिचय</Link><Link href="/events">कथा कार्यक्रम</Link><Link href="/schedule">कार्यक्रम सूची</Link><Link href="/gallery">फोटो गैलरी</Link></div><div><h4>सहयोग</h4><Link href="/donate">सेवा एवं सहयोग</Link><Link href="/contact">संपर्क करें</Link><Link href="/admin/login">प्रबंधक प्रवेश</Link><span className="footer-address">{contactPhone}</span></div><div className="footer-quote"><span>❧</span><p>श्रवणं कीर्तनं विष्णोः स्मरणं पादसेवनम्</p><small>श्रद्धा से सुनें • प्रेम से जीएँ</small><Link href="/events">आगामी कथा जानें <ArrowUpRight size={14} /></Link></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {siteName} । सर्वाधिकार सुरक्षित।</span><span>भक्ति • सेवा • संगति</span></div></footer>;
}
