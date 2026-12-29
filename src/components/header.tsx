"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Flower2 } from "lucide-react";

const links = [
    ["मुख्य पृष्ठ", "/"],
    ["श्रीमद्भागवत कथा", "/about"],
    ["हमारे बारे में", "/about"],
    ["कथा कार्यक्रम", "/events"],
    ["कार्यक्रम सूची", "/schedule"],
    ["फोटो गैलरी", "/gallery"],
    ["कथा वाचक", "/about#katha-vachak"],
    ["सेवा एवं सहयोग", "/donate"],
    ["संपर्क करें", "/contact"]
];

export function Header({ siteName = "Bhagwat.live" }: { siteName?: string }) {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();
    const activeIndex = links.findIndex(([, href]) => {
        const path = href.split("#")[0];
        return pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));
    });
    if (pathname.startsWith("/admin")) return null;
    return <header className="site-header">
        <div className="topline"><div className="container topline-inner"><span>ॐ नमो भगवते वासुदेवाय</span><span className="topline-right">भक्ति • ज्ञान • परंपरा</span></div></div>
        <div className="container nav-wrap">
            <Link href="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark"><Flower2 size={21} /></span><span><b>{siteName}</b><small>श्रीमद्भागवत कथा</small></span></Link>
            <button className="menu-toggle" aria-label={open ? "मेन्यू बंद करें" : "मेन्यू खोलें"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
            <nav className={open ? "nav-links open" : "nav-links"}>{links.map(([label, href], index) => {
                const isActive = index === activeIndex;
                const classes = [href === "/donate" ? "nav-donate" : "", isActive ? "nav-active" : ""].filter(Boolean).join(" ");
                return <Link className={classes || undefined} aria-current={isActive ? "page" : undefined} key={`${label}-${href}`} href={href} onClick={() => setOpen(false)}>{label}</Link>;
            })}</nav>
        </div>
    </header>;
}
