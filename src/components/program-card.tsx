import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import type { Program } from "@/lib/types";

export function ProgramCard({ program }: { program: Program }) {
    const date = program.start_date ? new Intl.DateTimeFormat("hi-IN", { dateStyle: "medium" }).format(new Date(`${program.start_date}T00:00:00`)) : "तिथि घोषित होगी";
    return <article className="program-card card"><Link href={`/events/${program.slug}`} className="program-art" style={{ backgroundImage: program.image_url ? `linear-gradient(0deg,rgba(23,44,89,.62),transparent 82%),url('${program.image_url}')` : undefined }}><span className="program-flower">ॐ</span><span className="tag">{program.status === "upcoming" ? "आगामी कथा" : "पूर्व आयोजन"}</span><span className="program-date">{date}</span></Link><div className="program-body"><h3>{program.title}</h3><p className="program-desc">{program.description || "इस कार्यक्रम का विवरण शीघ्र प्रकाशित किया जाएगा।"}</p><div className="program-meta"><span><CalendarDays size={15} />{program.daily_timing || "दैनिक समय घोषित होगा"}</span><span><MapPin size={15} />{program.venue_name || "स्थान घोषित होगा"}</span></div><Link className="text-link" href={`/events/${program.slug}`}>अधिक जानकारी <ArrowUpRight size={15} /></Link></div></article>;
}
