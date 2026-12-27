import type { Metadata } from "next";
import { CalendarDays } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { ProgramCard } from "@/components/program-card";
import { getPrograms } from "@/lib/data";
export const metadata: Metadata = { title: "कथा कार्यक्रम" };

export default async function EventsPage() {
    const programs = await getPrograms();
    const upcoming = programs.filter((event) => event.status === "upcoming");
    const past = programs.filter((event) => event.status === "completed");
    return <><section className="page-hero"><div className="container"><span className="eyebrow">श्रद्धा के पावन अवसर</span><h1>कथा कार्यक्रम</h1><p>श्रीमद्भागवत कथा, भजन संध्या, आरती और प्रसाद वितरण से जुड़ी सभी पवित्र प्रस्तुतियाँ।</p></div></section><section className="section"><div className="container"><SectionHeading eyebrow="आने वाले आयोजन" title="आगामी कथा एवं भजन कार्यक्रम" copy="तिथि और स्थान केवल पुष्ट होने पर यहाँ प्रकाशित किए जाते हैं।" /> {upcoming.length ? <div className="grid-3 event-list">{upcoming.map((event) => <ProgramCard key={event.id} program={event} />)}</div> : <div className="empty-state"><span className="empty-icon"><CalendarDays /></span><h3>अभी कोई नया कार्यक्रम घोषित नहीं हुआ है</h3><p>पुष्ट कथा तिथि और स्थान प्राप्त होते ही यहाँ प्रकाशित किए जाएँगे।</p><a className="text-link" href="/contact">आयोजक से संपर्क करें →</a></div>} {past.length > 0 && <div className="past-events"><SectionHeading eyebrow="दिव्य स्मृतियाँ" title="पूर्व कथा कार्यक्रम" /><div className="grid-3">{past.map((event) => <ProgramCard key={event.id} program={event} />)}</div></div>}</div></section></>;
}
